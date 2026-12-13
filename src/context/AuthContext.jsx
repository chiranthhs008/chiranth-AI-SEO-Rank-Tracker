import React, { createContext, useContext, useEffect, useState } from 'react';
import api from '../utils/api.js';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('rp-user')); } catch { return null; }
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem('rp-user', JSON.stringify(user));
      localStorage.setItem('token', user.token);
    } else {
      localStorage.removeItem('rp-user');
      localStorage.removeItem('token');
    }
  }, [user]);

  const login = async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password });
    setUser(data);
    return data;
  };

  const register = async (name, email, password) => {
    const { data } = await api.post('/auth/register', { name, email, password });
    setUser(data);
    return data;
  };

  const logout = async () => {
    try { await api.post('/auth/logout'); } catch {}
    setUser(null);
  };

  // Demo login for quick preview when backend is offline
  const demoLogin = () => {
    setUser({ _id: 'demo', name: 'Demo User', email: 'demo@rankpilot.com', role: 'admin', token: 'demo-token' });
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, demoLogin }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
