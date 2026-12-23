import React from 'react';
import { Navigate } from 'react-router-dom';
import { getStoredUser } from '../api/api.js';

function ProtectedRoute({ children, allowedRoles }) {
  const token = localStorage.getItem('token');
  const user = getStoredUser();

  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    if (user.role === 'SYSTEM_ADMIN') {
      return <Navigate to="/admin/dashboard" replace />;
    }
    if (user.role === 'STORE_OWNER') {
      return <Navigate to="/owner/dashboard" replace />;
    }
    return <Navigate to="/user/dashboard" replace />;
  }

  return children;
}

export default ProtectedRoute;
