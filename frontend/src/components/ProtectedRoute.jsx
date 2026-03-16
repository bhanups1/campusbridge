import { Navigate, Outlet, useLocation } from 'react-router-dom';
import React from 'react';
import { message } from 'antd';

// Main authentication protection component
const ProtectedRoute = ({ children, roles = [] }) => {
  const location = useLocation();
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  if (!token) {
    message.warning('Please login to access this page');
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (roles.length > 0 && !roles.includes(user.role)) {
    message.error('You do not have permission to access this page');
    return <Navigate to="/" replace />;
  }

  return children ? children : <Outlet />;
};

// Faculty-specific protection component
const FacultyProtectedRoute = ({ children }) => {
  const location = useLocation();
  const facultyToken = localStorage.getItem('token');
  const facultyData = JSON.parse(localStorage.getItem('facultyData') || '{}');

  if (!facultyToken) {
    message.warning('Faculty access required. Please login with faculty credentials');
    return <Navigate to="/faculty/login" state={{ from: location }} replace />;
  }

  if (facultyData?.status !== 'active') {
    message.error('Your faculty account is not active');
    return <Navigate to="/faculty/login" replace />;
  }

  return children ? children : <Outlet />;
};

export { ProtectedRoute, FacultyProtectedRoute };