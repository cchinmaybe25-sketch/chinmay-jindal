import { BarChart3, BrainCircuit, Code2, Lightbulb, Target, type LucideIcon } from "lucide-react";
import { experience } from "@/lib/site-content";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

const areaIcons: Record<string, LucideIcon> = {
  data: BarChart3,
  ai: BrainCircuit,
  web: Code2,
  problem: Lightbulb,
};

export function Experience() {
  return (
    <Section
      id="experience"
      index="03"
      label="Experience"
      title="Experience & Continuous Learning"
    >
      <Reveal>
        <article className="glass rounded-3xl p-6 sm:p-10">
          <header className="grid gap-4 border-b border-border pb-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-start">
            <div className="min-w-0">
              <h3 className="text-2xl font-semibold text-balance sm:text-3xl">
                {experience.position}
              </h3>
              <p className="mt-2 text-brand-cyan">{experience.organization}</p>
            </div>
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-border px-4 py-1.5 text-sm">
              <span className="size-2 rounded-full bg-brand-cyan" aria-hidden="true" />
              {experience.duration}
            </span>
          </header>

          <p className="mt-8 max-w-3xl text-lg leading-relaxed text-muted-foreground">
            {experience.description}
          </p>

          <h4 className="eyebrow mt-10 text-muted-foreground">Key areas of exploration</h4>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2">
            {experience.areas.map((area, i) => {
              const Icon = areaIcons[area.key] ?? Lightbulb;
              return (
                <li key={area.key}>
                  <Reveal delay={i * 0.06} className="h-full">
                    <div className="glow-card h-full rounded-2xl border border-border bg-background/40 p-6">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
                          <Icon className="size-5" />
                        </span>
                        <h5 className="font-display text-lg font-medium">{area.title}</h5>
                      </div>
                      <ul className="mt-4 space-y-2 text-muted-foreground">
                        {area.points.map((p) => (
                          <li key={p} className="flex gap-3">
                            <span
                              aria-hidden="true"
                              className="mt-2.5 h-px w-4 shrink-0 bg-brand-cyan"
                            />
                            {p}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ul>

          <div className="mt-10 flex gap-4 rounded-2xl border border-primary/40 bg-primary/10 p-6">
            <Target className="mt-1 size-5 shrink-0 text-primary" aria-hidden="true" />
            <div>
              <h4 className="eyebrow text-muted-foreground">Career objective</h4>
              <p className="mt-2 font-display text-lg leading-snug sm:text-xl">
                “{experience.objective}”
              </p>
            </div>
          </div>
        </article>
      </Reveal>
    </Section>
  );
}
