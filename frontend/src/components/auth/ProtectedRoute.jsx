import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth, getDashboardPath } from '../../context/AuthContext';

const AuthLoadingScreen = () => (
  <div className="min-h-screen bg-[#07090E] flex flex-col items-center justify-center gap-3 text-gray-300">
    <div className="w-10 h-10 rounded-full border-4 border-[#232a3b] border-t-[#079BB5] animate-spin" />
    <p className="text-xs font-medium tracking-wider uppercase text-gray-400">
      Verifying session...
    </p>
  </div>
);

export const ProtectedRoute = ({ allowedRoles, children }) => {
  const { isAuthenticated, role, initializing } = useAuth();

  if (initializing) {
    return <AuthLoadingScreen />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(role)) {
    return <Navigate to={getDashboardPath(role)} replace />;
  }

  return children || <Outlet />;
};

export const PublicOnlyRoute = ({ children }) => {
  const { isAuthenticated, role, initializing } = useAuth();

  if (initializing) {
    return <AuthLoadingScreen />;
  }

  if (isAuthenticated) {
    return <Navigate to={getDashboardPath(role)} replace />;
  }

  return children;
};
