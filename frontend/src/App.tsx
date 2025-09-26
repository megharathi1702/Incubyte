import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import SignUpPage from './pages/SignUpPage';
import SweetPage from './pages/SweetPage';
import AdminPage from './pages/AdminPage';
import Hero from './pages/Hero';

export default function App() {
  const [token, setToken] = useState<string | null>(localStorage.getItem('token'));
  const [role, setRole] = useState<string | null>(localStorage.getItem('role'));

  useEffect(() => {
    if (token && !role) {
      // optional: fetch user role from backend if needed
    }
  }, [token, role]);

  const handleLogout = () => {
    setToken(null);
    setRole(null);
    localStorage.removeItem('token');
    localStorage.removeItem('role');
  };

  // Generic Private Route for any role
  const PrivateRoute = ({ children, allowedRoles }: { children: JSX.Element, allowedRoles: string[] }) => {
    if (!token) return <Navigate to="/" />;
    if (!allowedRoles.includes(role!)) return <Navigate to={role === 'admin' ? '/admin' : '/shop'} />;
    return children;
  };

  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes */}
        <Route path="/login" element={<LoginPage onLogin={(t, r) => { setToken(t); setRole(r); }} />} />
        <Route path="/register" element={<SignUpPage onRegister={(t, r) => { setToken(t); setRole(r); }} />} />

        {/* User-only */}
        <Route path="/" element={
            <Hero token={token!} onLogout={handleLogout} />
          
        } />
        <Route path="/shop" element={
          <PrivateRoute allowedRoles={['user']}>
            <SweetPage token={token!} onLogout={handleLogout} />
          </PrivateRoute>
        } />

        {/* Admin-only */}
        <Route path="/admin" element={
          <PrivateRoute allowedRoles={['admin']}>
            <AdminPage token={token!} onLogout={handleLogout} />
          </PrivateRoute>
        } />

        {/* Catch-all */}
        <Route path="*" element={<Navigate to={token ? (role === 'admin' ? '/admin' : '/') : '/login'} />} />
      </Routes>
    </BrowserRouter>
  );
}
