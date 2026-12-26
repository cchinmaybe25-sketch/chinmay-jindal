import { Award, BookOpen, Feather, Globe2, Medal, Users, type LucideIcon } from "lucide-react";
import { achievements, counters } from "@/lib/site-content";
import { Counter } from "./Counter";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

const icons: Record<string, LucideIcon> = {
  mun: Globe2,
  literary: Feather,
  academic: BookOpen,
  certs: Award,
  sports: Medal,
  leadership: Users,
};

// Each category gets its own accent so the six cards read as distinct.
const accents = [
  "text-brand-cyan border-brand-cyan/40 bg-brand-cyan/10",
  "text-brand-violet border-brand-violet/40 bg-brand-violet/10",
  "text-primary border-primary/40 bg-primary/10",
];

export function Achievements() {
  return (
    <Section
      id="achievements"
      index="06"
      label="Achievements"
      title="Achievements Beyond Technology"
    >
      <Reveal>
        <dl className="glass grid grid-cols-2 overflow-hidden rounded-3xl md:grid-cols-3 lg:grid-cols-6">
          {counters.map((c) => (
            <div
              key={c.label}
              className="-mr-px -mb-px flex flex-col-reverse justify-end border-r border-b border-border p-5 sm:p-6"
            >
              <dt className="eyebrow mt-3 text-[0.65rem] leading-relaxed text-muted-foreground">
                {c.label}
              </dt>
              <dd className="mark w-fit font-display text-4xl font-semibold sm:text-5xl">
                <Counter value={c.value} suffix={c.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>

      <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {achievements.map((a, i) => {
          const Icon = icons[a.key] ?? Award;
          return (
            <li key={a.key}>
              <Reveal delay={(i % 3) * 0.08} className="h-full">
                <article className="glass glow-card h-full rounded-3xl p-6 sm:p-7">
                  <span
                    className={`inline-flex size-12 items-center justify-center rounded-2xl border ${accents[i % accents.length] ?? ""}`}
                  >
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-xl font-medium text-balance">{a.title}</h3>
                  <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-muted-foreground">
                    {a.points.map((p) => (
                      <li key={p} className="flex gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2 size-1.5 shrink-0 rounded-full bg-brand-cyan"
                        />
                        {p}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
