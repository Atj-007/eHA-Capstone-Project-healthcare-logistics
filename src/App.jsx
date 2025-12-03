import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { AdminLayout } from './components/AdminLayout';
import { Login } from './pages/Login';
import { HealthcareSupplyDashboard } from './pages/HealthcareSupplyDashboard';
import { InventoryPage } from './pages/InventoryPage';
import { ShipmentsPage } from './pages/ShipmentsPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { SuppliersPage } from './pages/SuppliersPage'; // New
import { ProtectedRoute } from './components/ProtectedRoute';

// App root with new suppliers route and toasts.
export const App = () => {
  return (
    <Router>
      <ToastContainer position="top-right" autoClose={3000} />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={
          <ProtectedRoute>
            <AdminLayout>
              <HealthcareSupplyDashboard />
            </AdminLayout>
          </ProtectedRoute>
        } />
        <Route path="/inventory" element={
          <ProtectedRoute>
            <AdminLayout>
              <InventoryPage />
            </AdminLayout>
          </ProtectedRoute>
        } />
        <Route path="/shipments" element={
          <ProtectedRoute>
            <AdminLayout>
              <ShipmentsPage />
            </AdminLayout>
          </ProtectedRoute>
        } />
        <Route path="/analytics" element={
          <ProtectedRoute>
            <AdminLayout>
              <AnalyticsPage />
            </AdminLayout>
          </ProtectedRoute>
        } />
        <Route path="/suppliers" element={ // New route
          <ProtectedRoute>
            <AdminLayout>
              <SuppliersPage />
            </AdminLayout>
          </ProtectedRoute>
        } />
      </Routes>
    </Router>
  );
};

export default App;