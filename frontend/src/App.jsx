import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
import ManageUsers from './pages/ManageUsers.jsx';
import ManageStores from './pages/ManageStores.jsx';
import UserDashboard from './pages/UserDashboard.jsx';
import StoreList from './pages/StoreList.jsx';
import StoreDetails from './pages/StoreDetails.jsx';
import OwnerDashboard from './pages/OwnerDashboard.jsx';
import { getStoredUser } from './api/api.js';

function HomeRedirect() {
  const user = getStoredUser();
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  if (user.role === 'SYSTEM_ADMIN') {
    return <Navigate to="/admin/dashboard" replace />;
  }
  if (user.role === 'STORE_OWNER') {
    return <Navigate to="/owner/dashboard" replace />;
  }
  return <Navigate to="/user/dashboard" replace />;
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomeRedirect />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Admin Routes */}
      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute allowedRoles={['SYSTEM_ADMIN']}>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/users"
        element={
          <ProtectedRoute allowedRoles={['SYSTEM_ADMIN']}>
            <ManageUsers />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/stores"
        element={
          <ProtectedRoute allowedRoles={['SYSTEM_ADMIN']}>
            <ManageStores />
          </ProtectedRoute>
        }
      />

      {/* Normal User Routes */}
      <Route
        path="/user/dashboard"
        element={
          <ProtectedRoute allowedRoles={['NORMAL_USER']}>
            <UserDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/stores"
        element={
          <ProtectedRoute allowedRoles={['NORMAL_USER', 'SYSTEM_ADMIN', 'STORE_OWNER']}>
            <StoreList />
          </ProtectedRoute>
        }
      />
      <Route
        path="/stores/:id"
        element={
          <ProtectedRoute allowedRoles={['NORMAL_USER', 'SYSTEM_ADMIN', 'STORE_OWNER']}>
            <StoreDetails />
          </ProtectedRoute>
        }
      />

      {/* Store Owner Routes */}
      <Route
        path="/owner/dashboard"
        element={
          <ProtectedRoute allowedRoles={['STORE_OWNER']}>
            <OwnerDashboard />
          </ProtectedRoute>
        }
      />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
