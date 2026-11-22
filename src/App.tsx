import { Routes, Route, Navigate } from 'react-router-dom';
import { LandingPage } from './pages/LandingPage';
import { GuardianLayout } from './pages/guardian/GuardianLayout';
import { PatientMode } from './pages/PatientMode';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/app/*" element={<GuardianLayout />} />
      <Route path="/patient" element={<PatientMode />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
