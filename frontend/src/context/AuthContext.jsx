import { useCallback, useEffect, useState } from 'react';
import * as authService from '../services/authService.js';
import { clearAuthToken, hasAuthToken } from '../services/api.js';
import { AuthContext } from './contexts.js';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const checkSession = useCallback(async () => {
    if (!hasAuthToken()) {
      setUser(null);
      setLoading(false);
      return;
    }
    try {
      const currentUser = await authService.fetchMe();
      setUser(currentUser);
    } catch {
      clearAuthToken();
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!hasAuthToken()) {
      setUser(null);
      setLoading(false);
      return;
    }
    let active = true;
    (async () => {
      try {
        const currentUser = await authService.fetchMe();
        if (active) setUser(currentUser);
      } catch {
        clearAuthToken();
        if (active) setUser(null);
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const login = async (credentials) => {
    const loggedInUser = await authService.login(credentials);
    setUser(loggedInUser);
    return loggedInUser;
  };

  const register = async (payload) => {
    const createdUser = await authService.register(payload);
    setUser(createdUser);
    return createdUser;
  };

  const logout = async () => {
    await authService.logout();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, checkSession }}>
      {children}
    </AuthContext.Provider>
  );
}
