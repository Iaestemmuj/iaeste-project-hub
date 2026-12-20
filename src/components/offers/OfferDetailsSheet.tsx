import { ApplyButton, APPLY_CLOSED_NOTE, APPLY_ONCE_NOTE } from "@/components/offers/ApplyButton";
import { ResponsiveSheet } from "@/components/offers/ResponsiveSheet";
import type { Offer } from "@/data/offers";
import { formatDeadline, isSafeApplyUrl, offerHeading } from "@/lib/offer-utils";

const TBA = "To be announced";

export function OfferDetailsSheet({ offer, onClose }: { offer: Offer | null; onClose: () => void }) {
  // Keep rendering nothing but a closed sheet when no offer is selected, so the exit animation can play.
  const details: [string, string][] = offer
    ? [
        ["Type", offer.type === "AC" ? "Annual Conference (AC)" : "Continuous Online Based Exchange (COBE)"],
        ["Country", offer.country || TBA],
        ["Offer code", offer.offerCode || TBA],
        ["Field / branch", offer.field || TBA],
        ["Duration", offer.duration || TBA],
        ["Suitable year", offer.suitableYear || TBA],
        ["Deadline", formatDeadline(offer.deadline) || TBA],
      ]
    : [];
  const canApply = offer ? isSafeApplyUrl(offer.applyUrl) : false;

  return (
    <ResponsiveSheet
      open={offer !== null}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      title={offer ? offerHeading(offer) : ""}
      {...(offer?.subtitle ? { description: offer.subtitle } : {})}
      footer={
        offer && (
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
            <p className="min-w-0 text-xs text-muted-foreground">{canApply ? APPLY_ONCE_NOTE : APPLY_CLOSED_NOTE}</p>
            <ApplyButton applyUrl={offer.applyUrl} className="px-7" />
          </div>
        )
      }
    >
      {offer && (
        <div className="space-y-5">
          {offer.description && (
            <p className="text-[0.95rem] leading-relaxed whitespace-pre-line text-navy/85">{offer.description}</p>
          )}
          <dl className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {details.map(([label, value]) => (
              <div key={label} className="rounded-2xl bg-mist/60 px-4 py-3">
                <dt className="text-[0.68rem] font-bold tracking-[0.14em] text-muted-foreground uppercase">{label}</dt>
                <dd className="mt-1 text-sm font-semibold break-words text-navy">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}
    </ResponsiveSheet>
  );
}
