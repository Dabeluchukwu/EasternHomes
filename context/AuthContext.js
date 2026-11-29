"use client";

import { createContext, useContext, useEffect, useState } from "react";
import api, { getAccessToken, setTokens, clearTokens } from "@/lib/api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [admin, setAdmin] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  // On mount, if a token exists, verify it via /me
  useEffect(() => {
    const checkAuth = async () => {
      const token = getAccessToken();
      if (!token) {
        setLoading(false);
        return;
      }
      try {
        const { data } = await api.get("/api/auth/me");
        setAdmin(data);
        setIsAuthenticated(true);
      } catch {
        clearTokens();
        setIsAuthenticated(false);
      } finally {
        setLoading(false);
      }
    };
    checkAuth();
  }, []);

  const login = async (email, password) => {
    const { data } = await api.post("/api/auth/login", { email, password });
    setTokens(data.accessToken, data.refreshToken);
    setAdmin({ _id: data._id, name: data.name, email: data.email });
    setIsAuthenticated(true);
    return data;
  };

  const logout = () => {
    clearTokens();
    setAdmin(null);
    setIsAuthenticated(false);
    if (typeof window !== "undefined") window.location.href = "/admin/login";
  };

  return (
    <AuthContext.Provider
      value={{ admin, isAuthenticated, loading, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);