import React, { useContext } from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import { userContext } from '../App';

const ProtectedRoutes = ({ role }) => {
    const { user, isAuthenticated } = useContext(userContext);

    if (isAuthenticated === null) return <div>Loading...</div>;

    if (!isAuthenticated) {
        return <Navigate to="/notlogin" />;
    }

    if (user && user.role !== role) {
        return <Navigate to="/unauthorized" />;
    }

    return <Outlet />;
};

export default ProtectedRoutes;
