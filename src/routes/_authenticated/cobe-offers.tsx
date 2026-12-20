import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

import { PageHero } from "@/components/layout/PageHero";
import { OffersBoard } from "@/components/offers/OffersBoard";
import type { OfferFilters } from "@/lib/offer-utils";

const searchSchema = z.object({
  q: z.string().optional().catch(undefined),
  country: z.string().optional().catch(undefined),
  branch: z.string().optional().catch(undefined),
});

export const Route = createFileRoute("/_authenticated/cobe-offers")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: "Continuous Online Based Exchange – IAESTE LC MUJ" },
      {
        name: "description",
        content: "Search COBE exchange offers by country and branch, view the details and apply through IAESTE LC MUJ.",
      },
      { property: "og:title", content: "Continuous Online Based Exchange – IAESTE LC MUJ" },
      {
        property: "og:description",
        content: "Search COBE exchange offers by country and branch, view the details and apply through IAESTE LC MUJ.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: CobeOffersPage,
});

function CobeOffersPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();

  const filters: OfferFilters = {
    ...(search.q ? { q: search.q } : {}),
    ...(search.country ? { country: search.country } : {}),
    ...(search.branch ? { branch: search.branch } : {}),
  };

  const handleChange = (next: OfferFilters) => {
    void navigate({
      to: ".",
      replace: true,
      resetScroll: false,
      search: {
        ...(next.q ? { q: next.q.slice(0, 80) } : {}),
        ...(next.country ? { country: next.country } : {}),
        ...(next.branch ? { branch: next.branch } : {}),
      },
    });
  };

  return (
    <div className="space-y-8">
      <PageHero eyebrow="COBE · Open all year" title="Continuous Online Based Exchange" />
      <OffersBoard type="COBE" filters={filters} onFiltersChange={handleChange} />
    </div>
  );
}
