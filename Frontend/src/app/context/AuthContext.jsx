import React, { createContext, useContext, useState } from 'react';
import { toast } from 'sonner';

import { login as apiLogin, register as apiRegister, getMe } from '../../api/auth';

const AuthContext = createContext(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  React.useEffect(() => {
    const token = localStorage.getItem('token');
    const refreshToken = localStorage.getItem('refreshToken');
    if (token && refreshToken) {
      checkAuth();
    } else {
      setLoading(false);
    }
  }, []);

  const checkAuth = async () => {
    try {
      const res = await getMe();
      const userData = res.data;

      if (userData && userData.firstName && userData.lastName) {
        userData.name = `${userData.firstName} ${userData.lastName}`;
      } else if (userData && userData.firstName) {
        userData.name = userData.firstName;
      } else if (userData) {
        userData.name = userData.username || userData.email.split('@')[0];
      }

      if (userData && !userData.username) {
        userData.username = userData.email.split('@')[0];
      }

      const normalizedRole = userData.role?.toString().toLowerCase() || 'employee';
      userData.role = normalizedRole;

      setUser(userData);
      return userData;
    } catch (err) {
      localStorage.removeItem('token');
      localStorage.removeItem('refreshToken');
      setUser(null);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    try {
      const res = await apiLogin({ email, password });
      const { token, refreshToken } = res.data;
      localStorage.setItem('token', token);
      localStorage.setItem('refreshToken', refreshToken);
      const userData = await checkAuth();
      toast.success('LoggedIn successfully');
      return userData;
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
      throw err;
    }
  };

  const register = async (userData) => {
    try {
      const res = await apiRegister(userData);
      const { token, refreshToken } = res.data;
      localStorage.setItem('token', token);
      localStorage.setItem('refreshToken', refreshToken);
      const userData = await checkAuth();
      toast.success('Account created successfully');
      return userData;
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
      throw err;
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('refreshToken');
    setUser(null);
  };

  const switchRole = (role) => {

    if (user) {
      setUser({ ...user, role });
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, switchRole, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};


