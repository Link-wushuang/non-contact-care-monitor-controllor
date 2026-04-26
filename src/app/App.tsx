import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Users from './pages/Users';
import HealthRecords from './pages/HealthRecords';
import ChatRecords from './pages/ChatRecords';
import RecognitionRecords from './pages/RecognitionRecords';
import Settings from './pages/Settings';
import OperationLogs from './pages/OperationLogs';
import Permissions from './pages/Permissions';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/login" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="users" element={<Users />} />
          <Route path="health-records" element={<HealthRecords />} />
          <Route path="chat-records" element={<ChatRecords />} />
          <Route path="recognition-records" element={<RecognitionRecords />} />
          <Route path="settings" element={<Settings />} />
          <Route path="operation-logs" element={<OperationLogs />} />
          <Route path="permissions" element={<Permissions />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}