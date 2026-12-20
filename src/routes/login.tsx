import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Eye, EyeOff, KeyRound, UserRound } from "lucide-react";
import { useState, type FormEvent } from "react";

import { PublicOnlyRoute } from "@/components/auth/ProtectedRoute";
import { SUPPORT_LINE } from "@/components/layout/AppShell";
import { LiquidBackground } from "@/components/layout/LiquidBackground";
import { LogoFull } from "@/components/layout/Logo";
import { useAuth } from "@/context/AuthContext";
import { cn } from "@/lib/utils";
import { AuthError } from "@/services/authService";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Login – IAESTE LC MUJ Offer Portal" },
      {
        name: "description",
        content: "Log in with your IAESTE LC MUJ member ID to browse exchange offers and read the guidelines.",
      },
      { property: "og:title", content: "Login – IAESTE LC MUJ Offer Portal" },
      {
        property: "og:description",
        content: "Log in with your IAESTE LC MUJ member ID to browse exchange offers and read the guidelines.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: LoginRoute,
});

function LoginRoute() {
  return (
    <PublicOnlyRoute>
      <LoginPage />
    </PublicOnlyRoute>
  );
}

const fieldClass =
  "h-13 w-full rounded-2xl border bg-card/90 pl-12 text-base text-navy placeholder:text-muted-foreground/80 transition-shadow focus-visible:border-royal focus-visible:outline-hidden focus-visible:ring-4 focus-visible:ring-royal/15";

function LoginPage() {
  const { login } = useAuth();
  const [loginId, setLoginId] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<{ loginId?: string; password?: string; form?: string }>({});

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (submitting) return;

    const next: typeof errors = {};
    if (!loginId.trim()) next.loginId = "Enter your Login ID";
    if (!password) next.password = "Enter your password";
    setErrors(next);
    if (next.loginId || next.password) return;

    setSubmitting(true);
    try {
      await login(loginId, password);
      // PublicOnlyRoute moves on to the portal once the session is set.
    } catch (error) {
      setErrors({
        form: error instanceof AuthError ? error.message : "Could not log in right now. Please try again.",
      });
      setSubmitting(false);
    }
  };

  return (
    <div className="relative flex min-h-dvh flex-col">
      <LiquidBackground />
      <main className="relative z-10 flex flex-1 items-center justify-center px-4 py-10">
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="glass w-full max-w-md rounded-[2.25rem] px-6 py-8 shadow-float sm:px-10 sm:py-10"
        >
          <LogoFull className="mx-auto h-36 sm:h-40" />
          <h1 className="text-ombre mt-6 text-center text-[1.7rem] leading-tight font-extrabold text-balance sm:text-3xl">
            IAESTE LC MUJ Offer Portal
          </h1>
          <p className="mt-2 text-center text-sm text-muted-foreground">Log in with your member ID to continue.</p>

          <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-4">
            <div>
              <label htmlFor="login-id" className="mb-1.5 block text-sm font-semibold text-navy">
                Login ID
              </label>
              <div className="relative">
                <UserRound
                  className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-royal"
                  aria-hidden="true"
                />
                <input
                  id="login-id"
                  name="loginId"
                  type="text"
                  autoComplete="username"
                  autoCapitalize="none"
                  autoCorrect="off"
                  spellCheck={false}
                  maxLength={64}
                  value={loginId}
                  onChange={(event) => {
                    setLoginId(event.target.value);
                    setErrors((prev) => ({ ...(prev.password ? { password: prev.password } : {}) }));
                  }}
                  placeholder="Your member ID"
                  aria-invalid={errors.loginId ? true : undefined}
                  aria-describedby={errors.loginId ? "login-id-error" : undefined}
                  className={cn(fieldClass, "pr-4", errors.loginId ? "border-destructive" : "border-input")}
                />
              </div>
              {errors.loginId && (
                <p id="login-id-error" className="mt-1.5 text-sm font-medium text-destructive">
                  {errors.loginId}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="login-password" className="mb-1.5 block text-sm font-semibold text-navy">
                Password
              </label>
              <div className="relative">
                <KeyRound
                  className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-royal"
                  aria-hidden="true"
                />
                <input
                  id="login-password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  maxLength={128}
                  value={password}
                  onChange={(event) => {
                    setPassword(event.target.value);
                    setErrors((prev) => ({ ...(prev.loginId ? { loginId: prev.loginId } : {}) }));
                  }}
                  placeholder="Your password"
                  aria-invalid={errors.password ? true : undefined}
                  aria-describedby={errors.password ? "login-password-error" : undefined}
                  className={cn(fieldClass, "pr-13", errors.password ? "border-destructive" : "border-input")}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((value) => !value)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  aria-pressed={showPassword}
                  className="absolute top-1/2 right-1.5 flex size-10 -translate-y-1/2 items-center justify-center rounded-full text-navy/70 transition-colors hover:bg-mist hover:text-navy"
                >
                  {showPassword ? (
                    <EyeOff className="size-5" aria-hidden="true" />
                  ) : (
                    <Eye className="size-5" aria-hidden="true" />
                  )}
                </button>
              </div>
              {errors.password && (
                <p id="login-password-error" className="mt-1.5 text-sm font-medium text-destructive">
                  {errors.password}
                </p>
              )}
            </div>

            {errors.form && (
              <motion.p
                role="alert"
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-2xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm font-semibold text-destructive"
              >
                {errors.form}
              </motion.p>
            )}

            <button
              type="submit"
              disabled={submitting}
              data-loading={submitting}
              className="btn-liquid flex h-13 w-full items-center justify-center rounded-2xl text-base font-bold tracking-wide"
            >
              {submitting ? (
                <>
                  <span className="liquid-dots" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </span>
                  <span className="sr-only">Logging in…</span>
                </>
              ) : (
                "Login"
              )}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            Facing trouble logging in? Contact an IAESTE LC member.
          </p>
        </motion.div>
      </main>
      <footer className="relative z-10 px-4 pb-6 text-center text-sm text-muted-foreground">{SUPPORT_LINE}</footer>
    </div>
  );
}
