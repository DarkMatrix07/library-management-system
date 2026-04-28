import { createContext, useEffect, useState } from "react";
import api from "../api/client";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function restoreSession() {
      const token = localStorage.getItem("library-token");
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const response = await api.get("/auth/me");
        setUser(response.data.user);
      } catch (error) {
        localStorage.removeItem("library-token");
      } finally {
        setLoading(false);
      }
    }

    restoreSession();
  }, []);

  function persistAuth(data) {
    localStorage.setItem("library-token", data.token);
    setUser(data.user);
  }

  function logout() {
    localStorage.removeItem("library-token");
    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        persistAuth,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
