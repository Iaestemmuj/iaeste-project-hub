import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

import { authService, type AuthUser } from "@/services/authService";

type AuthStatus = "loading" | "authenticated" | "unauthenticated";

interface AuthContextValue {
  user: AuthUser | null;
  status: AuthStatus;
  isAdmin: boolean;
  login: (loginId: string, password: string) => Promise<AuthUser>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  // The session lives in the browser, so it is unknown while the server renders:
  // start as "loading" and restore it after mount.
  const [user, setUser] = useState<AuthUser | null>(null);
  const [status, setStatus] = useState<AuthStatus>("loading");

  useEffect(() => {
    const apply = (next: AuthUser | null) => {
      setUser(next);
      setStatus(next ? "authenticated" : "unauthenticated");
    };
    apply(authService.getCurrentUser());
    return authService.onAuthChange(apply);
  }, []);

  const login = useCallback((loginId: string, password: string) => authService.login(loginId, password), []);
  const logout = useCallback(() => authService.logout(), []);

  const value = useMemo<AuthContextValue>(
    () => ({ user, status, isAdmin: user?.role === "admin", login, logout }),
    [user, status, login, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside <AuthProvider>");
  return context;
}
