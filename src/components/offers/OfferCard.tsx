import { motion } from "framer-motion";
import { CalendarClock, EyeOff, GraduationCap, MapPin, Pencil, Trash2 } from "lucide-react";

import { ApplyButton, APPLY_CLOSED_NOTE, APPLY_ONCE_NOTE } from "@/components/offers/ApplyButton";
import type { Offer } from "@/data/offers";
import { formatDeadline, isSafeApplyUrl, offerHeading } from "@/lib/offer-utils";
import { cn } from "@/lib/utils";

interface OfferCardProps {
  offer: Offer;
  index: number;
  isAdmin: boolean;
  onView: (offer: Offer) => void;
  onEdit: (offer: Offer) => void;
  onDelete: (offer: Offer) => void;
}

export function OfferCard({ offer, index, isAdmin, onView, onEdit, onDelete }: OfferCardProps) {
  const heading = offerHeading(offer);
  const showCountryLine = offer.country && heading !== offer.country;
  const canApply = isSafeApplyUrl(offer.applyUrl);

  return (
    <motion.article
      layout="position"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.32, delay: Math.min(index, 6) * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "ombre-border group flex flex-col rounded-[1.75rem] p-5 shadow-soft transition-[box-shadow,translate] duration-300 hover:-translate-y-1 hover:shadow-float sm:p-6",
        !offer.isActive && "opacity-70",
      )}
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className="bg-liquid rounded-full px-3 py-1 text-[0.68rem] font-bold tracking-[0.16em] text-primary-foreground">
          {offer.type}
        </span>
        {offer.offerCode && (
          <span className="rounded-full bg-mist px-3 py-1 font-mono text-xs font-semibold text-navy">
            {offer.offerCode}
          </span>
        )}
        {!offer.isActive && (
          <span className="inline-flex items-center gap-1 rounded-full border border-navy/20 px-2.5 py-1 text-[0.68rem] font-semibold text-navy">
            <EyeOff className="size-3" aria-hidden="true" /> Hidden from members
          </span>
        )}
      </div>

      <h3 className="mt-4 text-2xl leading-tight font-bold text-navy">{heading}</h3>
      {offer.subtitle && <p className="mt-1 text-sm font-semibold text-royal">{offer.subtitle}</p>}

      <dl className="mt-3 space-y-1.5 text-sm text-navy/80">
        {showCountryLine && (
          <div className="flex items-start gap-2">
            <MapPin className="mt-0.5 size-4 shrink-0 text-royal" aria-hidden="true" />
            <dt className="sr-only">Country</dt>
            <dd className="min-w-0">{offer.country}</dd>
          </div>
        )}
        {offer.field && (
          <div className="flex items-start gap-2">
            <GraduationCap className="mt-0.5 size-4 shrink-0 text-royal" aria-hidden="true" />
            <dt className="sr-only">Field</dt>
            <dd className="min-w-0">{offer.field}</dd>
          </div>
        )}
        {offer.deadline && (
          <div className="flex items-start gap-2">
            <CalendarClock className="mt-0.5 size-4 shrink-0 text-royal" aria-hidden="true" />
            <dt className="sr-only">Deadline</dt>
            <dd className="min-w-0">Apply by {formatDeadline(offer.deadline)}</dd>
          </div>
        )}
      </dl>

      {offer.description && (
        <p className="mt-3 line-clamp-4 text-sm leading-relaxed text-muted-foreground">{offer.description}</p>
      )}

      <div className="mt-auto pt-5">
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => onView(offer)}
            className="inline-flex h-11 items-center justify-center rounded-full border border-royal/30 bg-card text-sm font-bold tracking-wider text-royal transition-colors hover:border-royal hover:bg-mist"
          >
            VIEW
          </button>
          <ApplyButton applyUrl={offer.applyUrl} />
        </div>
        <p className="mt-2.5 text-xs text-muted-foreground">{canApply ? APPLY_ONCE_NOTE : APPLY_CLOSED_NOTE}</p>

        {isAdmin && (
          <div className="mt-4 flex items-center gap-2 border-t border-border pt-3">
            <span className="mr-auto text-[0.68rem] font-bold tracking-[0.16em] text-muted-foreground uppercase">
              Admin
            </span>
            <button
              type="button"
              onClick={() => onEdit(offer)}
              className="inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-sm font-semibold text-navy transition-colors hover:bg-mist"
            >
              <Pencil className="size-3.5" aria-hidden="true" /> Edit
            </button>
            <button
              type="button"
              onClick={() => onDelete(offer)}
              className="inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-sm font-semibold text-destructive transition-colors hover:bg-destructive/10"
            >
              <Trash2 className="size-3.5" aria-hidden="true" /> Delete
            </button>
          </div>
        )}
      </div>
    </motion.article>
  );
}

export function OfferCardSkeleton() {
  return (
    <div className="surface rounded-[1.75rem] p-6" aria-hidden="true">
      <div className="skeleton-shimmer h-6 w-24 rounded-full" />
      <div className="skeleton-shimmer mt-5 h-7 w-2/3 rounded-lg" />
      <div className="skeleton-shimmer mt-3 h-4 w-1/2 rounded-lg" />
      <div className="skeleton-shimmer mt-6 h-4 w-full rounded-lg" />
      <div className="skeleton-shimmer mt-2 h-4 w-4/5 rounded-lg" />
      <div className="mt-6 grid grid-cols-2 gap-2.5">
        <div className="skeleton-shimmer h-11 rounded-full" />
        <div className="skeleton-shimmer h-11 rounded-full" />
      </div>
    </div>
  );
}
