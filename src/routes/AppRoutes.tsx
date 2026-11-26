import { Navigate, Route, Routes } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout/MainLayout';
import SessionLayout from '../layouts/SessionLayout/SessionLayout';
import UploadLecturePage from '../pages/UploadLecturePage/UploadLecturePage';
import TeachBackSessionPage from '../pages/TeachBackSessionPage/TeachBackSessionPage';
import GapReportPage from '../pages/GapReportPage/GapReportPage';
import { PATHS } from './paths';

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path={PATHS.upload} element={<UploadLecturePage />} />
        <Route path={PATHS.gapReport} element={<GapReportPage />} />
      </Route>
      <Route element={<SessionLayout />}>
        <Route path={PATHS.session} element={<TeachBackSessionPage />} />
      </Route>
      <Route path="*" element={<Navigate to={PATHS.upload} replace />} />
    </Routes>
  );
}
