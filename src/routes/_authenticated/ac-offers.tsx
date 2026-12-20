import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

import { PageHero } from "@/components/layout/PageHero";
import { OffersBoard } from "@/components/offers/OffersBoard";

export const Route = createFileRoute("/_authenticated/ac-offers")({
  head: () => ({
    meta: [
      { title: "Annual Conference Offers – IAESTE LC MUJ" },
      {
        name: "description",
        content: "Browse and apply for Annual Conference (AC) exchange offers open to members of IAESTE LC MUJ.",
      },
      { property: "og:title", content: "Annual Conference Offers – IAESTE LC MUJ" },
      {
        property: "og:description",
        content: "Browse and apply for Annual Conference (AC) exchange offers open to members of IAESTE LC MUJ.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AcOffersPage,
});

const requirements = [
  "Get selected at MUJ as the most suitable candidate.",
  "Get accepted by the Employer in the receiving country.",
];

function AcOffersPage() {
  return (
    <div className="space-y-8">
      <PageHero eyebrow="AC · One-to-One Offers" title="Annual Conference Offers" />

      <motion.section
        aria-labelledby="what-is-ac"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.08 }}
        className="ombre-border rounded-[2rem] p-5 shadow-soft sm:p-9"
      >
        <h2 id="what-is-ac" className="text-2xl font-bold text-navy sm:text-3xl">
          What is an AC Offer?
        </h2>
        <div className="mt-4 max-w-3xl space-y-4 text-[0.97rem] leading-relaxed text-navy/85">
          <p>
            Annual Conference Offers (AC) are One-to-One Offers, which are exchanged annually at the Annual General
            Conference. These Offers are solely meant for the members of IAESTE India, LC MUJ, and hence the
            competition is low when compared with COBE and FCFS Offers. To get selected for an AC Offer, you need to –
          </p>
          <ul className="space-y-2.5">
            {requirements.map((item) => (
              <li key={item} className="flex items-start gap-3 rounded-2xl bg-mist/70 px-4 py-3 font-semibold text-navy">
                <span className="bg-liquid mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full text-primary-foreground">
                  <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                </span>
                <span className="min-w-0">{item}</span>
              </li>
            ))}
          </ul>
          <p>
            Get ready to witness a plethora of opportunities, explore a new country and its culture, and at the same
            time, a chance to work in a professional environment and imbibe the skills that are needed to thrive in
            today's competitive world with AC Offers 2026 Coming Soon. Kindly go through the Guidelines carefully.
          </p>
        </div>
      </motion.section>

      <div>
        <h2 className="mb-4 text-2xl font-bold text-navy">Offers</h2>
        <OffersBoard type="AC" />
      </div>
    </div>
  );
}
