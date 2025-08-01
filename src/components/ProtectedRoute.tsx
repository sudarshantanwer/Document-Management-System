import React from 'react';
import { Navigate } from 'react-router-dom';

interface ProtectedRouteProps {
  children: React.ReactNode;
  role?: string;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, role }) => {
  // TODO: Check JWT and user role
  const hasAccess = true; // Replace with real logic
  return hasAccess ? <>{children}</> : <Navigate to="/login" />;
};
