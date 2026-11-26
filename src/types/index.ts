export interface Topic { id: string; title: string; description: string; concepts: number; pages: string; }
export type ConceptStatus = 'understood' | 'clarifying' | 'in-progress' | 'not-explored';
export interface ChecklistItem { id: string; title: string; status: ConceptStatus; page: string; note?: string; }
export interface Message { id: string; role: 'lina' | 'student'; time: string; text: string; tag?: { label: string; variant: 'neutral' | 'warning' }; }
export interface UploadedFile { name: string; meta: string; }
