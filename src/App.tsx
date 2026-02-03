import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

// Public Pages
import Landing from './pages/Landing';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ForgotPassword from './pages/ForgotPassword';

// Dashboard Pages
import Home from './pages/Home';
import ScanConfig from './pages/ScanConfig';
import ScanProgress from './pages/ScanProgress';
import ScanResults from './pages/ScanResults';
import Scans from './pages/Scans';
import Reports from './pages/Reports';
import ReportDetail from './pages/ReportDetail';
import Profile from './pages/Profile';
import Admin from './pages/Admin';

const App: React.FC = () => {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />

          {/* Protected Dashboard Routes */}
          <Route path="/dashboard" element={<ProtectedRoute><Home /></ProtectedRoute>} />
          
          {/* Scan Workflow */}
          <Route path="/scan/new" element={<ProtectedRoute><ScanConfig /></ProtectedRoute>} />
          <Route path="/scan/:id/progress" element={<ProtectedRoute><ScanProgress /></ProtectedRoute>} />
          <Route path="/scan/:id/results" element={<ProtectedRoute><ScanResults /></ProtectedRoute>} />
          <Route path="/scans" element={<ProtectedRoute><Scans /></ProtectedRoute>} />
          
          {/* Reports */}
          <Route path="/reports" element={<ProtectedRoute><Reports /></ProtectedRoute>} />
          <Route path="/reports/:id" element={<ProtectedRoute><ReportDetail /></ProtectedRoute>} />
          
          {/* User Management */}
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          
          {/* Admin Panel */}
          <Route path="/admin" element={<ProtectedRoute><Admin /></ProtectedRoute>} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
};

export default App;
