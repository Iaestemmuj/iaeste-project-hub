import { beforeEach, describe, expect, it } from "vitest";

import { AuthError, createMockAuthAdapter, login } from "@/services/authService";

describe("auth service (mock provider)", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("logs a member in with demo001 / demo123", async () => {
    const auth = createMockAuthAdapter(0);
    const user = await auth.login("demo001", "demo123");
    expect(user.role).toBe("member");
    expect(auth.getCurrentUser()?.loginId).toBe("demo001");
  });

  it("gives the demo admin the admin role", async () => {
    const auth = createMockAuthAdapter(0);
    expect((await auth.login("admin001", "admin123")).role).toBe("admin");
  });

  it('rejects wrong credentials with "Invalid ID or password"', async () => {
    const auth = createMockAuthAdapter(0);
    await expect(auth.login("demo001", "wrong")).rejects.toThrow("Invalid ID or password");
    await expect(auth.login("nobody", "demo123")).rejects.toThrow("Invalid ID or password");
    expect(auth.getCurrentUser()).toBeNull();
  });

  it("rejects empty fields before reaching the provider", async () => {
    await expect(login("  ", "")).rejects.toBeInstanceOf(AuthError);
  });

  it("keeps the session across a refresh and clears it on logout", async () => {
    const auth = createMockAuthAdapter(0);
    await auth.login("demo001", "demo123");
    expect(createMockAuthAdapter(0).getCurrentUser()?.loginId).toBe("demo001");
    await auth.logout();
    expect(createMockAuthAdapter(0).getCurrentUser()).toBeNull();
  });

  it("notifies listeners when the user changes", async () => {
    const auth = createMockAuthAdapter(0);
    const seen: (string | null)[] = [];
    const stop = auth.onAuthChange((user) => seen.push(user?.loginId ?? null));
    await auth.login("demo001", "demo123");
    await auth.logout();
    stop();
    expect(seen).toEqual(["demo001", null]);
  });
});
