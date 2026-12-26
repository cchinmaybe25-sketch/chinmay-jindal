import { GraduationCap, School } from "lucide-react";
import { education } from "@/lib/site-content";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function Education() {
  return (
    <Section id="education" index="02" label="Education" title="Where I've been learning">
      <ol className="relative ml-3 border-l border-border sm:ml-5">
        {education.map((item, i) => (
          <li key={item.institution} className="relative pb-10 pl-8 last:pb-0 sm:pl-12">
            <span
              aria-hidden="true"
              className="absolute top-7 -left-[1.2rem] inline-flex size-10 items-center justify-center rounded-full border border-border bg-background text-brand-cyan"
            >
              {i === 0 ? <GraduationCap className="size-4" /> : <School className="size-4" />}
            </span>
            <Reveal delay={i * 0.08}>
              <article className="glass glow-card grid gap-6 rounded-3xl p-6 sm:p-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
                <div className="min-w-0">
                  <p className="eyebrow text-muted-foreground">{item.period}</p>
                  <h3 className="mt-3 text-2xl font-semibold text-balance">{item.institution}</h3>
                  <p className="mt-1 text-brand-cyan">{item.programme}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {item.details.map((d) => (
                      <li
                        key={d}
                        className="rounded-full border border-border px-3 py-1 text-sm text-muted-foreground"
                      >
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
                {item.stat ? (
                  <div className="rounded-2xl border border-primary/40 bg-primary/10 px-8 py-5 text-center">
                    <p className="text-gradient font-display text-5xl font-semibold tabular-nums">
                      {item.stat.value}
                    </p>
                    <p className="eyebrow mt-2 text-muted-foreground">{item.stat.label}</p>
                  </div>
                ) : null}
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
