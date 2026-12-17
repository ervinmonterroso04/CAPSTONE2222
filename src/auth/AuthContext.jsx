import { createContext, useContext, useEffect, useState } from "react";
import { apiFetch } from "../api";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = useState(sessionStorage.getItem("token"));
  /** The logged-in user ({ id, username, ... }), or null. */
  const [user, setUser] = useState(null);

  useEffect(() => {
    if (!token) {
      sessionStorage.removeItem("token");
      setUser(null);
      return;
    }
    sessionStorage.setItem("token", token);
    apiFetch("/users/me", { token })
      .then(setUser)
      // An expired or invalid token logs the user out.
      .catch(() => setToken(null));
  }, [token]);

  const register = async ({ username, email, password }) => {
    setToken(
      await apiFetch("/users/register", {
        method: "POST",
        body: { username, email, password },
      }),
    );
  };

  const login = async ({ username, password }) => {
    setToken(
      await apiFetch("/users/login", {
        method: "POST",
        body: { username, password },
      }),
    );
  };

  const demoLogin = async () => {
    setToken(await apiFetch("/users/demo", { method: "POST" }));
  };

  const logout = () => setToken(null);

  const value = { token, user, register, login, demoLogin, logout };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw Error("useAuth must be used within an AuthProvider");
  return context;
}
