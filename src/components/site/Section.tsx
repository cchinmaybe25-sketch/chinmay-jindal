import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

/** A page section with the numbered editorial heading used across the site. */
export function Section({
  id,
  index,
  label,
  title,
  intro,
  children,
}: {
  id: string;
  index: string;
  label: string;
  title: string;
  intro?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="relative py-20 sm:py-28">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="flex items-center gap-4 text-muted-foreground">
            <span className="eyebrow text-brand-cyan">{index}</span>
            <span className="h-px w-12 bg-border" aria-hidden="true" />
            <span className="eyebrow">{label}</span>
          </div>
          <h2
            id={`${id}-title`}
            className="mt-5 max-w-3xl text-4xl font-semibold text-balance sm:text-5xl lg:text-6xl"
          >
            {title}
          </h2>
          {intro ? (
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {intro}
            </p>
          ) : null}
        </Reveal>
        <div className="mt-12 sm:mt-16">{children}</div>
      </div>
    </section>
  );
}
