import { Link, useRouterState } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { BookOpenCheck, Globe2, LogOut, Trophy, type LucideIcon } from "lucide-react";
import { useState, type ReactNode } from "react";
import { toast } from "sonner";

import { LiquidBackground } from "@/components/layout/LiquidBackground";
import { LogoLockup } from "@/components/layout/Logo";
import { useAuth } from "@/context/AuthContext";
import { cn } from "@/lib/utils";

const tabs: { to: "/ac-offers" | "/cobe-offers" | "/guidelines"; label: string; short: string; icon: LucideIcon }[] = [
  { to: "/ac-offers", label: "AC Offers", short: "AC Offers", icon: Trophy },
  { to: "/cobe-offers", label: "COBE Offers", short: "COBE Offers", icon: Globe2 },
  { to: "/guidelines", label: "Guidelines", short: "Guidelines", icon: BookOpenCheck },
];

const blobSpring = { type: "spring", stiffness: 380, damping: 30, mass: 0.9 } as const;

function TabLinks({ variant, pathname }: { variant: "desktop" | "mobile"; pathname: string }) {
  return (
    <>
      {tabs.map((tab) => {
        const active = pathname === tab.to || pathname.startsWith(`${tab.to}/`);
        const Icon = tab.icon;
        return (
          <Link
            key={tab.to}
            to={tab.to}
            aria-current={active ? "page" : undefined}
            className={cn(
              "relative flex items-center justify-center font-semibold transition-colors duration-200",
              variant === "desktop"
                ? "gap-2 rounded-full px-5 py-2.5 text-sm"
                : "min-w-0 flex-1 flex-col gap-1 rounded-3xl px-2 py-2 text-[0.7rem]",
              active ? "text-primary-foreground" : "text-navy/70 hover:text-navy",
            )}
          >
            {active && (
              <motion.span
                layoutId={`tab-blob-${variant}`}
                transition={blobSpring}
                className="tab-blob absolute inset-0 rounded-full"
                aria-hidden="true"
              />
            )}
            <Icon className={cn("relative z-10 shrink-0", variant === "desktop" ? "size-4" : "size-5")} />
            <span className="relative z-10 truncate">{variant === "desktop" ? tab.label : tab.short}</span>
          </Link>
        );
      })}
    </>
  );
}

export const SUPPORT_LINE = "Contact IAESTE LC members in case of any support and assistance.";

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const { user, logout } = useAuth();
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await logout();
    } catch {
      toast.error("Could not log out. Please try again.");
      setLoggingOut(false);
    }
  };

  return (
    <div className="relative flex min-h-dvh flex-col">
      <LiquidBackground />

      <header className="sticky top-0 z-40 px-3 pt-3 sm:px-6">
        <div className="glass mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 rounded-full pr-2 pl-4 sm:pl-5">
          <Link to="/ac-offers" className="min-w-0 rounded-full" aria-label="IAESTE LC MUJ Offer Portal home">
            <LogoLockup />
          </Link>

          <nav aria-label="Sections" className="hidden items-center gap-1 rounded-full bg-mist/70 p-1 md:flex">
            <TabLinks variant="desktop" pathname={pathname} />
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            {user && (
              <span className="hidden text-right leading-tight lg:block">
                <span className="block text-sm font-semibold text-navy">{user.name}</span>
                <span className="block text-[0.7rem] font-medium tracking-wide text-muted-foreground uppercase">
                  {user.role === "admin" ? "Admin" : "Member"} · {user.loginId}
                </span>
              </span>
            )}
            <button
              type="button"
              onClick={handleLogout}
              disabled={loggingOut}
              className="inline-flex h-11 items-center gap-2 rounded-full border border-royal/20 bg-card/80 px-4 text-sm font-semibold text-navy transition-colors hover:border-royal/50 hover:bg-mist disabled:opacity-60"
            >
              <LogOut className="size-4" aria-hidden="true" />
              {loggingOut ? "Logging out…" : "Logout"}
            </button>
          </div>
        </div>
      </header>

      <motion.main
        key={pathname}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto w-full max-w-6xl flex-1 px-4 pt-6 pb-10 sm:px-6 sm:pt-10"
      >
        {children}
      </motion.main>

      <footer className="relative z-10 px-4 pb-[calc(6.5rem+env(safe-area-inset-bottom))] text-center text-sm text-muted-foreground md:pb-8">
        {SUPPORT_LINE}
      </footer>

      <nav
        aria-label="Sections"
        className="fixed inset-x-0 bottom-0 z-40 px-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] md:hidden"
      >
        <div className="glass mx-auto flex max-w-md items-stretch gap-1 rounded-[2rem] p-1.5">
          <TabLinks variant="mobile" pathname={pathname} />
        </div>
      </nav>
    </div>
  );
}
