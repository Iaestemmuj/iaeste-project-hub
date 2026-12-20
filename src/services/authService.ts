/**
 * Auth service layer. Pages and components call only the functions exported
 * here (login, logout, getCurrentUser, onAuthChange) and never a provider.
 *
 * Today the adapter is the in-memory MOCK below. To move to Firebase, write an
 * AuthAdapter backed by Firebase Auth and call setAuthAdapter() once at startup
 * (see src/lib/firebase.ts). Nothing else changes.
 */

export type UserRole = "member" | "admin";

export interface AuthUser {
  id: string;
  loginId: string;
  name: string;
  role: UserRole;
}

export type AuthErrorCode = "missing-fields" | "invalid-credentials" | "network";

export class AuthError extends Error {
  readonly code: AuthErrorCode;

  constructor(code: AuthErrorCode, message: string) {
    super(message);
    this.name = "AuthError";
    this.code = code;
  }
}

export type AuthListener = (user: AuthUser | null) => void;

export interface AuthAdapter {
  login(loginId: string, password: string): Promise<AuthUser>;
  logout(): Promise<void>;
  /** The signed-in user restored from the provider's own session, if any. */
  getCurrentUser(): AuthUser | null;
  /** Calls back whenever the signed-in user changes; returns an unsubscribe. */
  onAuthChange(callback: AuthListener): () => void;
}

/* -------------------------------------------------------------------------- */
/*  MOCK provider — demo accounts only. Remove when Firebase is connected.     */
/* -------------------------------------------------------------------------- */

interface MockAccount extends AuthUser {
  password: string;
}

const MOCK_ACCOUNTS: readonly MockAccount[] = [
  { id: "u-demo001", loginId: "demo001", password: "demo123", name: "Demo Member", role: "member" },
  { id: "u-demo002", loginId: "demo002", password: "demo456", name: "Second Member", role: "member" },
  { id: "u-admin001", loginId: "admin001", password: "admin123", name: "Demo Admin", role: "admin" },
];

const SESSION_KEY = "iaeste-lc-muj.session.v1";
const MOCK_DELAY_MS = 700;

function hasStorage(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

function toUser(account: MockAccount): AuthUser {
  return { id: account.id, loginId: account.loginId, name: account.name, role: account.role };
}

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function createMockAuthAdapter(delayMs: number = MOCK_DELAY_MS): AuthAdapter {
  const listeners = new Set<AuthListener>();

  // The session stores only the user id; name and role always come from the
  // account list, so editing the stored value cannot grant another role.
  const readSession = (): AuthUser | null => {
    if (!hasStorage()) return null;
    try {
      const id = window.localStorage.getItem(SESSION_KEY);
      const account = MOCK_ACCOUNTS.find((a) => a.id === id);
      return account ? toUser(account) : null;
    } catch {
      return null;
    }
  };

  const writeSession = (user: AuthUser | null) => {
    if (hasStorage()) {
      try {
        if (user) window.localStorage.setItem(SESSION_KEY, user.id);
        else window.localStorage.removeItem(SESSION_KEY);
      } catch {
        // Storage can be blocked (private mode); the session then lasts for this tab only.
      }
    }
    current = user;
    listeners.forEach((listener) => listener(user));
  };

  let current: AuthUser | null = readSession();

  if (hasStorage()) {
    // Keep several open tabs in step: logging out in one logs out the others.
    window.addEventListener("storage", (event) => {
      if (event.key !== SESSION_KEY) return;
      current = readSession();
      listeners.forEach((listener) => listener(current));
    });
  }

  return {
    async login(loginId, password) {
      await wait(delayMs);
      const id = loginId.trim().toLowerCase();
      const account = MOCK_ACCOUNTS.find((a) => a.loginId.toLowerCase() === id);
      if (!account || account.password !== password) {
        throw new AuthError("invalid-credentials", "Invalid ID or password");
      }
      const user = toUser(account);
      writeSession(user);
      return user;
    },
    async logout() {
      await wait(Math.min(delayMs, 250));
      writeSession(null);
    },
    getCurrentUser() {
      return current;
    },
    onAuthChange(callback) {
      listeners.add(callback);
      return () => {
        listeners.delete(callback);
      };
    },
  };
}

/* -------------------------------------------------------------------------- */
/*  Public API                                                                 */
/* -------------------------------------------------------------------------- */

let adapter: AuthAdapter | null = null;

function getAdapter(): AuthAdapter {
  adapter ??= createMockAuthAdapter();
  return adapter;
}

/** Swap the provider (for example to Firebase). Call once, before first use. */
export function setAuthAdapter(next: AuthAdapter): void {
  adapter = next;
}

export async function login(loginId: string, password: string): Promise<AuthUser> {
  if (!loginId.trim() || !password) {
    throw new AuthError("missing-fields", "Enter your Login ID and password");
  }
  return getAdapter().login(loginId, password);
}

export function logout(): Promise<void> {
  return getAdapter().logout();
}

export function getCurrentUser(): AuthUser | null {
  return getAdapter().getCurrentUser();
}

export function onAuthChange(callback: AuthListener): () => void {
  return getAdapter().onAuthChange(callback);
}

export const authService = { login, logout, getCurrentUser, onAuthChange };
