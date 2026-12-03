import React, { createContext, useContext, useState, useEffect } from 'react';
import { registerUser, loginUser, fetchCurrentUser, updateStudentProfile, logoutUser } from '../services/authService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [token, setToken] = useState(() => localStorage.getItem('token'));
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!token) return;
    fetchCurrentUser()
      .then((u) => {
        if (u && u.id) {
          setUser(u);
          localStorage.setItem('user', JSON.stringify(u));
        }
      })
      .catch(() => {});
  }, [token]);

  const register = async (formData) => {
    const data = await registerUser(formData);
    if (data?.token) setToken(data.token);
    if (data?.user) setUser(data.user);
    return data;
  };

  const login = async (credentials) => {
    const data = await loginUser(credentials);
    if (data?.token) setToken(data.token);
    if (data?.user) setUser(data.user);
    return data;
  };

  const updateProfile = async (updates) => {
    const updatedUser = await updateStudentProfile(updates);
    if (updatedUser) {
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
    }
    return updatedUser;
  };

  const logout = () => {
    logoutUser();
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        setUser,
        token,
        loading,
        register,
        login,
        updateProfile,
        logout,
        isAuthenticated: Boolean(user || token)
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}