import React, { useContext } from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import { userContext } from '../App';

const GeneralProtectedRoutes = () => {
    const { isAuthenticated } = useContext(userContext);

    if (isAuthenticated === null) return <div>Loading...</div>;

    if (!isAuthenticated) {
        return <Navigate to="/notlogin" />;
    }

    return <Outlet />;
};

export default GeneralProtectedRoutes;
