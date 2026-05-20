import { createContext, useContext, useEffect, useState } from 'react';
import apiClient from '../api/client.js';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(window.localStorage.getItem('cw_token'));

  useEffect(() => {
    if (token) {
      window.localStorage.setItem('cw_token', token);
      apiClient.defaults.headers.common.Authorization = `Bearer ${token}`;
      apiClient.get('/auth/me').then((res) => setUser(res.data.user)).catch(() => logout());
    }
  }, [token]);

  const login = async (credentials) => {
    const { data } = await apiClient.post('/auth/login', credentials);
    setToken(data.token);
    setUser(data.user);
    return data;
  };

  const register = async (payload) => {
    const { data } = await apiClient.post('/auth/register', payload);
    setToken(data.token);
    setUser(data.user);
    return data;
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    window.localStorage.removeItem('cw_token');
    delete apiClient.defaults.headers.common.Authorization;
  };

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
