import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  fetchAdminProfile,
  loginAdmin,
  logoutAdmin,
} from '../services/authService';
import { AUTH_TOKEN_KEY } from '../utils/constants';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadProfile = async () => {
    const token = localStorage.getItem(AUTH_TOKEN_KEY);
    if (!token) {
      setAdmin(null);
      setLoading(false);
      return;
    }

    try {
      const profile = await fetchAdminProfile();
      setAdmin(profile);
    } catch {
      localStorage.removeItem(AUTH_TOKEN_KEY);
      setAdmin(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProfile();
  }, []);

  const login = async (credentials) => {
    const data = await loginAdmin(credentials);
    localStorage.setItem(AUTH_TOKEN_KEY, data.token);
    setAdmin(data.admin);
    return data;
  };

  const logout = async () => {
    try {
      await logoutAdmin();
    } catch {
      // Clear local session even if server token already expired
    }
    localStorage.removeItem(AUTH_TOKEN_KEY);
    setAdmin(null);
  };

  const hasPermission = (permission) => {
    if (!admin) return false;
    const perms = admin.permissions || [];
    return perms.includes('*') || perms.includes(permission);
  };

  return (
    <AuthContext.Provider
      value={{
        admin,
        loading,
        isAuthenticated: Boolean(admin),
        login,
        logout,
        refreshProfile: loadProfile,
        hasPermission,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuthContext = () => useContext(AuthContext);
