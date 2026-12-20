import { useNavigate } from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import { LiquidBackground } from "@/components/layout/LiquidBackground";
import { useAuth } from "@/context/AuthContext";

function SessionLoader() {
  return (
    <div className="relative flex min-h-dvh items-center justify-center">
      <LiquidBackground />
      <div role="status" className="relative z-10 flex flex-col items-center gap-4 text-royal">
        <span className="liquid-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
        <span className="text-sm font-medium text-muted-foreground">Opening the portal…</span>
      </div>
    </div>
  );
}

/** Shows its children to signed-in users only; everyone else goes to /login. */
export function ProtectedRoute({ children }: { children: ReactNode }) {
  const { status } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (status === "unauthenticated") void navigate({ to: "/login", replace: true });
  }, [status, navigate]);

  if (status !== "authenticated") return <SessionLoader />;
  return <>{children}</>;
}

/** For /login: signed-in users are sent on to the portal. */
export function PublicOnlyRoute({ children }: { children: ReactNode }) {
  const { status } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (status === "authenticated") void navigate({ to: "/ac-offers", replace: true });
  }, [status, navigate]);

  if (status !== "unauthenticated") return <SessionLoader />;
  return <>{children}</>;
}
