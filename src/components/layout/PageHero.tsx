import type { ReactNode } from "react";

/** Ombre title band at the top of each logged-in page. */
export function PageHero({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <div className="bg-ombre relative overflow-hidden rounded-[2rem] px-5 py-8 shadow-soft sm:px-10 sm:py-12">
      <p className="text-xs font-bold tracking-[0.22em] text-royal uppercase">{eyebrow}</p>
      <h1 className="mt-3 max-w-3xl text-[2rem] leading-[1.05] font-extrabold text-balance text-navy sm:text-5xl">
        {title}
      </h1>
      {children && <div className="mt-4 max-w-2xl text-[0.95rem] leading-relaxed text-navy/80">{children}</div>}
    </div>
  );
}
