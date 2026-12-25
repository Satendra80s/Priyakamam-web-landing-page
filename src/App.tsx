import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ToastBanner } from './components/ui/ToastBanner';
import { SiteDataProvider } from './context/SiteDataContext';
import { AdminClientsPage } from './pages/AdminClientsPage';
import { AdminDashboard } from './pages/AdminDashboard';
import { AdminWebpageEditorPage } from './pages/AdminWebpageEditorPage';
import { LandingPage } from './pages/LandingPage';
import { PrivacyPolicyPage, TermsPage } from './pages/LegalPages';
import { WorkWithMePage } from './pages/WorkWithMePage';

export function App() {
  return (
    <SiteDataProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/work-with-me" element={<WorkWithMePage />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/clients" element={<AdminClientsPage />} />
          <Route path="/admin/content" element={<AdminWebpageEditorPage />} />
          <Route path="/privacy" element={<PrivacyPolicyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <ToastBanner />
      </BrowserRouter>
    </SiteDataProvider>
  );
}

export default App;
