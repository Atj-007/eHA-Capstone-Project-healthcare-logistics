import React from 'react';
import { Navigate } from 'react-router-dom';

// Route guard for authentication. Checks localStorage for mock JWT.
export const ProtectedRoute = ({ children }) => {
    const isAuthenticated = !!localStorage.getItem('jwt');
    return isAuthenticated ? children : <Navigate to="/login" />;
};