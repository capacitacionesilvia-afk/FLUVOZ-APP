import React from 'react';
import { HashRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import DashboardLayout from './components/DashboardLayout';
import Evaluation from './components/Evaluation';
import DashboardSummary from './components/DashboardSummary';
import DashboardReferences from './components/DashboardReferences';
import DashboardSettings from './components/DashboardSettings';
import DashboardGuide from './components/DashboardGuide';

const AppContent: React.FC = () => {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const isStudentMode = params.get('mode') === 'student';
  const isGuestMode = params.get('mode') === 'guest';

  return (
    <Routes>
      <Route path="/" element={<Evaluation isStudentMode={isStudentMode} />} />
      <Route path="/dashboard" element={isStudentMode ? <Navigate to="/" replace /> : <DashboardLayout isGuestMode={isGuestMode} />}>
        <Route index element={<Navigate to="summary" replace />} />
        <Route path="summary" element={<DashboardSummary />} />
        <Route path="references" element={<DashboardReferences />} />
        <Route path="guide" element={<DashboardGuide />} />
        <Route path="settings" element={isGuestMode ? <Navigate to="/dashboard/summary" replace /> : <DashboardSettings />} />
      </Route>
    </Routes>
  );
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <AppContent />
    </HashRouter>
  );
};

export default App;