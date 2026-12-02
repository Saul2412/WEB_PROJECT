import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { STORAGE_KEYS } from "../utils/constants";
import { setAuthToken, clearAuthToken } from "../services/apiClient";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const savedUser = localStorage.getItem(STORAGE_KEYS.USER);
      const savedRole = localStorage.getItem(STORAGE_KEYS.ROLE);
      if (savedUser && savedRole) {
        setUser(JSON.parse(savedUser));
        setRole(savedRole.toUpperCase());
      }
    } catch {
      // Si la sesión está corrupta, se ignora
    } finally {
      setLoading(false);
    }
  }, []);

  const login = useCallback((userData, userRole, accessToken) => {
    const normalizedRole = userRole?.toUpperCase();

    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(userData));
    localStorage.setItem(STORAGE_KEYS.ROLE, normalizedRole);
    if (accessToken) {
      setAuthToken(accessToken, true);
    }

    setUser(userData);
    setRole(normalizedRole);
    return { user: userData, role: normalizedRole };
  }, []);

  const logout = useCallback(() => {
    clearAuthToken();
    setUser(null);
    setRole(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, role, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth debe usarse dentro de AuthProvider");
  }
  return context;
};
