import { ArrowUpRight } from "lucide-react";

import { isSafeApplyUrl } from "@/lib/offer-utils";
import { cn } from "@/lib/utils";

const base =
  "btn-liquid inline-flex h-11 items-center justify-center gap-1.5 rounded-full px-5 text-sm font-bold tracking-wider";

/** Opens the offer's Google Form in a new tab; disabled until a form link exists. */
export function ApplyButton({ applyUrl, className }: { applyUrl: string; className?: string }) {
  if (!isSafeApplyUrl(applyUrl)) {
    return (
      <button type="button" disabled className={cn(base, className)} title="The application form is not open yet">
        APPLY
      </button>
    );
  }
  return (
    <a href={applyUrl} target="_blank" rel="noopener noreferrer" className={cn(base, className)}>
      APPLY
      <ArrowUpRight className="size-4" aria-hidden="true" />
      <span className="sr-only">(opens the application form in a new tab)</span>
    </a>
  );
}

export const APPLY_ONCE_NOTE = "Each offer's form may be filled only once.";
export const APPLY_CLOSED_NOTE = "The application form for this offer is not open yet.";
