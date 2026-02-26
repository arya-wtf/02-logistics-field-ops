import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { DashboardLayout } from './layouts/DashboardLayout';
import { CommandCenter } from './pages/CommandCenter';
import { JobsList } from './pages/JobsList';
import { DriverManagement } from './pages/DriverManagement';
import { Reports } from './pages/Reports';
import { CreateJob } from './pages/CreateJob';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />

        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<CommandCenter />} />
          <Route path="jobs" element={<JobsList />} />
          <Route path="jobs/new" element={<CreateJob />} />
          <Route path="drivers" element={<DriverManagement />} />
          <Route path="reports" element={<Reports />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
