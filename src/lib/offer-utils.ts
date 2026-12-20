import type { Offer } from "@/data/offers";

export interface OfferFilters {
  q?: string;
  country?: string;
  branch?: string;
}

/** Search matches country, offer code, field, title and description; chips match exactly. */
export function filterOffers(offers: readonly Offer[], filters: OfferFilters): Offer[] {
  const q = filters.q?.trim().toLowerCase() ?? "";
  return offers.filter((offer) => {
    if (filters.country && offer.country !== filters.country) return false;
    if (filters.branch && offer.field !== filters.branch) return false;
    if (!q) return true;
    return [offer.country, offer.offerCode, offer.field, offer.title, offer.subtitle ?? "", offer.description]
      .join(" ")
      .toLowerCase()
      .includes(q);
  });
}

export function uniqueValues(offers: readonly Offer[], key: "country" | "field"): string[] {
  return Array.from(new Set(offers.map((offer) => offer[key]).filter((value) => value.length > 0))).sort(
    (a, b) => a.localeCompare(b),
  );
}

/** Only http(s) links may be opened by APPLY. */
export function isSafeApplyUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function offerHeading(offer: Offer): string {
  return offer.title || offer.country || offer.offerCode || "Untitled offer";
}

export function formatDeadline(deadline: string): string {
  if (!deadline) return "";
  const date = new Date(`${deadline}T00:00:00`);
  if (Number.isNaN(date.getTime())) return deadline;
  return date.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
}
