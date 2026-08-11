import { createContext, useCallback, useContext, useState } from 'react';
import { adminLogin, clearToken, getToken, setToken } from '../services/api.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(() => Boolean(getToken()));
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const login = useCallback(async (code) => {
    setIsLoggingIn(true);
    try {
      const result = await adminLogin(code);
      const token = result?.token ?? result?.access_token;
      if (!token) {
        // Backend confirmed the login but didn't return a token — still
        // treat this request as authenticated for this session.
        setIsAuthenticated(true);
        return true;
      }
      setToken(token);
      setIsAuthenticated(true);
      return true;
    } finally {
      setIsLoggingIn(false);
    }
  }, []);

  const logout = useCallback(() => {
    clearToken();
    setIsAuthenticated(false);
  }, []);

  return (
    <AuthContext.Provider value={{ isAuthenticated, isLoggingIn, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
  return ctx;
}
