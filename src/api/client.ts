import type {
  ChecklistItem,
  ConceptStatus,
  Message,
  Topic,
  UploadedFile,
} from "../types";

// ---- Backend DTOs (mirror TeachBack.Contracts; enums arrive as strings) ----
export type ApiConceptStatus =
  | "NotExplored"
  | "InProgress"
  | "Clarifying"
  | "Understood";
export type ApiFinalStatus =
  | "Understood"
  | "Partial"
  | "Incorrect"
  | "NotAddressed";

export interface ApiDocument {
  id: string;
  fileName: string;
  sizeBytes: number;
  pageCount: number;
  totalCharacters: number;
  createdAt: string;
  expiresAt: string;
  isSampleData: boolean;
}
export interface ApiConceptSummary {
  id: string;
  position: number;
  title: string;
  description: string;
  pageNumber: number;
  segmentIds: string[];
}
export interface ApiTopic {
  id: string;
  documentId: string;
  title: string;
  description: string;
  startPage: number;
  endPage: number;
  keyConcepts: ApiConceptSummary[];
}
export interface ApiMessage {
  id: string;
  role: "Student" | "Lina";
  text: string;
  type: "Explanation" | "Question" | "Hint";
  createdAt: string;
  isSampleData: boolean;
}
export interface ApiConcept {
  id: string;
  position: number;
  title: string;
  pageNumber: number;
  segmentIds: string[];
  status: ApiConceptStatus;
  statusReason: string | null;
  evidenceSegmentId: string | null;
  evidencePage: number | null;
}
export interface ApiChecklist {
  sessionId: string;
  currentConceptIndex: number;
  allConceptsUnderstood: boolean;
  concepts: ApiConcept[];
}
export interface ApiSession {
  id: string;
  documentId: string;
  topic: ApiTopic;
  state: "Active" | "Paused" | "Ended";
  mode: "Standard" | "HintFirst";
  currentConceptIndex: number;
  hintCount: number;
  aiCallCount: number;
  messageCount: number;
  messages: ApiMessage[];
  checklist: ApiChecklist;
  createdAt: string;
  lastActivityAt: string;
  expiresAt: string;
  isSampleData: boolean;
}
export interface ApiSendMessageResponse {
  studentMessage: ApiMessage;
  linaMessage: ApiMessage;
  checklist: ApiChecklist;
  evaluationFailed: boolean;
  allConceptsUnderstood: boolean;
  replayed: boolean;
  isSampleData: boolean;
}
export interface ApiHintResponse {
  message: ApiMessage;
  hintCount: number;
  isSampleData: boolean;
}
export interface ApiNextConceptResponse {
  message: ApiMessage;
  currentConceptIndex: number;
  checklist: ApiChecklist;
}
export interface ApiReport {
  sessionId: string;
  isProvisional: boolean;
  usedIncrementalResultsOnly: boolean;
  isSampleData: boolean;
  summary: {
    totalConcepts: number;
    understood: number;
    partial: number;
    incorrect: number;
    notAddressed: number;
  };
  gaps: {
    conceptId: string;
    conceptTitle: string;
    pageNumber: number;
    segmentId: string;
    status: ApiFinalStatus;
    reason: string;
    recommendedAction: string;
    studentQuote: string | null;
  }[];
  statistics: {
    durationSeconds: number;
    totalMessageCount: number;
    hintCount: number;
    conceptsCovered: number;
    generatedAt: string;
  };
}

// ---- HTTP ----
export class ApiError extends Error {
  code: string;
  status: number;
  constructor(message: string, code: string, status: number) {
    super(message);
    this.code = code;
    this.status = status;
  }
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const res = await fetch(`/api${path}`, init);
  if (res.status === 204) return undefined as T;
  const body = await res.json().catch(() => null);

  if (!res.ok) {
    const err = body?.error as
      | {
          code?: string;
          message?: string;
        }
      | undefined;

    const friendly =
      err?.code === "AI_UNAVAILABLE" || res.status === 503
        ? "The AI service is busy right now. Please try again in a moment."
        : (err?.message ?? `Request failed (${res.status})`);

    throw new ApiError(friendly, err?.code ?? "UNKNOWN", res.status);
  }
  
  return body as T;
}

const json = (body: unknown): RequestInit => ({
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(body),
});

export const api = {
  uploadDocument: (file: File) => {
    const form = new FormData();
    form.append("file", file);
    return request<ApiDocument>("/documents", { method: "POST", body: form });
  },
  getDocument: (id: string) => request<ApiDocument>(`/documents/${id}`),
  getTopics: (documentId: string) =>
    request<ApiTopic[]>(`/documents/${documentId}/topics`),
  createSession: (
    documentId: string,
    topicId: string,
    mode: "Standard" | "HintFirst" = "Standard",
  ) =>
    request<ApiSession>("/sessions", {
      method: "POST",
      ...json({ documentId, topicId, mode }),
    }),
  getSession: (id: string) => request<ApiSession>(`/sessions/${id}`),
  sendMessage: (id: string, text: string) =>
    request<ApiSendMessageResponse>(`/sessions/${id}/messages`, {
      method: "POST",
      ...json({ clientMessageId: crypto.randomUUID(), text }),
    }),
  hint: (id: string) =>
    request<ApiHintResponse>(`/sessions/${id}/hint`, { method: "POST" }),
  nextConcept: (id: string) =>
    request<ApiNextConceptResponse>(`/sessions/${id}/next-concept`, {
      method: "POST",
    }),
  pause: (id: string) =>
    request<ApiSession>(`/sessions/${id}/pause`, { method: "POST" }),
  resume: (id: string) =>
    request<ApiSession>(`/sessions/${id}/resume`, { method: "POST" }),
  end: (id: string) =>
    request<ApiReport>(`/sessions/${id}/end`, { method: "POST" }),
  getReport: (id: string) => request<ApiReport>(`/sessions/${id}/report`),
};

// ---- Mappers: API shapes -> the shapes your components already use ----
const CONCEPT_STATUS: Record<ApiConceptStatus, ConceptStatus> = {
  NotExplored: "not-explored",
  InProgress: "in-progress",
  Clarifying: "clarifying",
  Understood: "understood",
};

export const errorMessage = (e: unknown) =>
  e instanceof ApiError ? e.message : "Something went wrong. Please try again.";

export const toUploadedFile = (
  d: ApiDocument,
  topicCount: number,
): UploadedFile => ({
  name: d.fileName,
  meta: `${(d.sizeBytes / 1048576).toFixed(1)} MB · ${d.pageCount} pages · ${topicCount} topics detected`,
});

export const toTopic = (t: ApiTopic): Topic => ({
  id: t.id,
  title: t.title,
  description: t.description,
  concepts: t.keyConcepts.length,
  pages:
    t.startPage === t.endPage
      ? `Page ${t.startPage}`
      : `Pages ${t.startPage}–${t.endPage}`,
});

export const toMessage = (m: ApiMessage): Message => ({
  id: m.id,
  role: m.role === "Lina" ? "lina" : "student",
  time: new Date(m.createdAt).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  }),
  text: m.text,
  tag: m.type === "Hint" ? { label: "Hint", variant: "neutral" } : undefined,
});

export const toChecklistItems = (c: ApiChecklist): ChecklistItem[] =>
  c.concepts.map((x) => ({
    id: x.id,
    title: x.title,
    status: CONCEPT_STATUS[x.status],
    page: `p. ${x.pageNumber}`,
    note: x.statusReason ?? undefined,
  }));
