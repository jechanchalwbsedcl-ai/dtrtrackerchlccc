
import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { DataProvider } from './context/DataContext';
import Layout from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import MaintenanceForm from './pages/MaintenanceForm';
import RecordsList from './pages/RecordsList';
import FieldDashboard from './pages/FieldDashboard';
import { UserRole } from './types';

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <Layout>{children}</Layout> : <Navigate to="/login" />;
};

const RoleRedirect: React.FC = () => {
  const { user } = useAuth();
  
  if (!user) return <Navigate to="/login" />;
  
  if (user.role === UserRole.ADMIN) {
    return <Dashboard />;
  }
  return <FieldDashboard />;
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <DataProvider>
        <Router>
          <Routes>
            <Route path="/login" element={<Login />} />
            
            {/* Default Route Redirects based on Role */}
            <Route path="/" element={
              <ProtectedRoute>
                <RoleRedirect />
              </ProtectedRoute>
            } />

            {/* Admin Dashboard */}
            <Route path="/dashboard" element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } />

            {/* Field User Dashboard */}
            <Route path="/field-dashboard" element={
              <ProtectedRoute>
                <FieldDashboard />
              </ProtectedRoute>
            } />

            {/* Form Page */}
            <Route path="/form" element={
              <ProtectedRoute>
                <MaintenanceForm />
              </ProtectedRoute>
            } />

            {/* Records List */}
            <Route path="/records" element={
              <ProtectedRoute>
                <RecordsList />
              </ProtectedRoute>
            } />
          </Routes>
        </Router>
      </DataProvider>
    </AuthProvider>
  );
};

export default App;
