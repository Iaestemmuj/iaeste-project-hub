import emblem from "@/assets/iaeste-emblem.png.asset.json";
import fullLogo from "@/assets/iaeste-lc-muj-logo.png.asset.json";
import { cn } from "@/lib/utils";

/** The complete IAESTE LC MUJ mark (emblem and wordmark). */
export function LogoFull({ className }: { className?: string }) {
  return (
    <img
      src={fullLogo.url}
      alt="IAESTE LC MUJ"
      width={638}
      height={824}
      fetchPriority="high"
      decoding="async"
      className={cn("h-auto w-auto select-none", className)}
      draggable={false}
    />
  );
}

/** Emblem with the name set beside it, for the navbar. */
export function LogoLockup({ className }: { className?: string }) {
  return (
    <span className={cn("flex min-w-0 items-center gap-2.5", className)}>
      <img
        src={emblem.url}
        alt=""
        width={516}
        height={542}
        fetchPriority="high"
        decoding="async"
        className="h-10 w-auto shrink-0 select-none"
        draggable={false}
      />
      <span className="flex min-w-0 flex-col leading-none">
        <span className="font-display text-[1.05rem] font-bold tracking-[0.14em] text-navy">IAESTE</span>
        <span className="mt-1 truncate text-[0.62rem] font-semibold tracking-[0.3em] text-muted-foreground">
          LC MUJ
        </span>
      </span>
    </span>
  );
}
