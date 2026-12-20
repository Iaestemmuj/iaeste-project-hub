import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Phone, TriangleAlert } from "lucide-react";

import { PageHero } from "@/components/layout/PageHero";
import { guidelines, guidelinesHeading } from "@/data/guidelines";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_authenticated/guidelines")({
  head: () => ({
    meta: [
      { title: "Guidelines for the exchange season 2026 – IAESTE LC MUJ" },
      {
        name: "description",
        content: "The 20 guidelines every IAESTE LC MUJ member must follow when applying for exchange offers in 2026.",
      },
      { property: "og:title", content: "Guidelines for the exchange season 2026 – IAESTE LC MUJ" },
      {
        property: "og:description",
        content: "The 20 guidelines every IAESTE LC MUJ member must follow when applying for exchange offers in 2026.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: GuidelinesPage,
});

function GuidelinesPage() {
  const important = guidelines.filter((item) => item.highlight);

  return (
    <div className="space-y-8">
      <PageHero eyebrow="Read before you apply" title={guidelinesHeading}>
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-semibold text-navy">Most important:</span>
          {important.map((item) => (
            <a
              key={item.number}
              href={`#guideline-${item.number}`}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-card/85 px-3.5 py-1.5 text-sm font-bold text-royal shadow-soft transition-colors hover:bg-card"
            >
              <TriangleAlert className="size-3.5" aria-hidden="true" />
              {item.number}. {item.highlight?.label}
            </a>
          ))}
        </div>
      </PageHero>

      <ol className="mx-auto max-w-3xl space-y-3.5">
        {guidelines.map((item) => {
          const highlighted = Boolean(item.highlight);
          return (
            <motion.li
              key={item.number}
              id={`guideline-${item.number}`}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -40px 0px" }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className={cn(
                "grid scroll-mt-28 grid-cols-[auto_minmax(0,1fr)] gap-3.5 rounded-3xl p-4 sm:gap-5 sm:p-6",
                highlighted ? "bg-liquid text-primary-foreground shadow-float" : "surface text-navy",
              )}
            >
              <span
                className={cn(
                  "flex size-10 shrink-0 items-center justify-center rounded-2xl font-display text-base font-extrabold sm:size-12 sm:text-lg",
                  highlighted ? "bg-card text-royal" : "bg-ombre text-navy",
                )}
                aria-hidden="true"
              >
                {item.number}
              </span>
              <div className="min-w-0">
                <span className="sr-only">Guideline {item.number}.</span>
                {item.highlight && (
                  <p className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-card/20 px-3 py-1 text-[0.68rem] font-bold tracking-[0.16em] uppercase">
                    <TriangleAlert className="size-3.5" aria-hidden="true" />
                    Important · {item.highlight.label}
                  </p>
                )}
                <p className={cn("text-[0.97rem] leading-relaxed", highlighted && "font-semibold")}>{item.text}</p>
                {item.bullets && (
                  <ul className="mt-3 space-y-2">
                    {item.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className={cn(
                          "flex items-start gap-2.5 rounded-2xl px-3.5 py-2.5 text-[0.93rem] leading-relaxed",
                          highlighted ? "bg-card/15" : "bg-mist/70",
                        )}
                      >
                        <span
                          className={cn(
                            "mt-2 size-1.5 shrink-0 rounded-full",
                            highlighted ? "bg-primary-foreground" : "bg-royal",
                          )}
                          aria-hidden="true"
                        />
                        <span className="min-w-0">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {item.contacts && (
                  <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {item.contacts.map((contact) => (
                      <li key={contact.tel}>
                        <a
                          href={`tel:${contact.tel}`}
                          className="ombre-border flex min-h-14 items-center gap-3 rounded-2xl px-3.5 py-2.5 transition-shadow hover:shadow-soft"
                        >
                          <span className="bg-liquid flex size-9 shrink-0 items-center justify-center rounded-full text-primary-foreground">
                            <Phone className="size-4" aria-hidden="true" />
                          </span>
                          <span className="min-w-0 leading-tight">
                            <span className="block truncate text-sm font-bold text-navy">{contact.name}</span>
                            <span className="block text-sm font-semibold text-royal">{contact.phone}</span>
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </motion.li>
          );
        })}
      </ol>
    </div>
  );
}
