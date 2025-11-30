import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

const AUTH_STORAGE_KEY = 'authUser';

const isAuthenticated = (): boolean => {
        try {
                const raw = localStorage.getItem(AUTH_STORAGE_KEY);
                return !!raw;
        } catch {
                return false;
        }
};

export const ProtectedRoute: React.FC = () => {
        if (!isAuthenticated()) {
                return <Navigate to="/login" replace />;
        }
        return <Outlet />;
};

export default ProtectedRoute;
