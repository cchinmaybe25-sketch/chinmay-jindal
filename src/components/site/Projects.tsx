import { Check, Github, Plus } from "lucide-react";
import { projects, upcomingProjectAreas } from "@/lib/site-content";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

// Real big-integer results, computed exactly, to illustrate what INTAL does.
function factorial(n: number): string {
  let r = BigInt(1);
  for (let i = 2; i <= n; i++) r *= BigInt(i);
  return r.toString();
}
function fibonacci(n: number): string {
  let a = BigInt(0);
  let b = BigInt(1);
  for (let i = 0; i < n; i++) [a, b] = [b, a + b];
  return a.toString();
}

const coverLines = [
  { expr: "50!", value: factorial(50) },
  { expr: "fib(250)", value: fibonacci(250) },
  { expr: "2^200", value: (BigInt(2) ** BigInt(200)).toString() },
];

function IntalCover() {
  return (
    <div
      role="img"
      aria-label="INTAL computing exact results for very large numbers"
      className="relative flex h-full min-h-72 flex-col justify-between overflow-hidden rounded-2xl border border-border bg-background/60 p-6"
    >
      <div
        aria-hidden="true"
        className="blob -top-10 -right-10 size-56 bg-[var(--blob-c)]"
      />
      <div aria-hidden="true" className="relative flex items-center gap-1.5">
        <span className="size-2.5 rounded-full bg-brand-violet/70" />
        <span className="size-2.5 rounded-full bg-primary/70" />
        <span className="size-2.5 rounded-full bg-brand-cyan/70" />
        <span className="eyebrow ml-3 text-muted-foreground">intal — exact arithmetic</span>
      </div>
      <div aria-hidden="true" className="relative mt-8 space-y-4 font-mono text-xs sm:text-sm">
        {coverLines.map((l) => (
          <div key={l.expr}>
            <p className="text-brand-cyan">
              <span className="text-muted-foreground">&gt;</span> {l.expr}
            </p>
            <p className="break-all text-foreground/85">{l.value}</p>
          </div>
        ))}
      </div>
      <p
        aria-hidden="true"
        className="text-gradient relative mt-8 font-display text-6xl font-bold tracking-tight sm:text-7xl"
      >
        INTAL
      </p>
    </div>
  );
}

export function Projects() {
  return (
    <Section
      id="projects"
      index="05"
      label="Projects"
      title="Featured Projects"
      intro="Work that puts algorithms, mathematics, and careful problem-solving into practice."
    >
      <div className="space-y-6">
        {projects.map((project) => (
          <Reveal key={project.name}>
            <article className="glass glow-card grid gap-8 rounded-3xl p-5 sm:p-8 lg:grid-cols-2 lg:gap-10">
              <IntalCover />
              <div className="min-w-0">
                <p className="eyebrow text-brand-cyan">Featured project</p>
                <h3 className="mt-3 text-3xl font-semibold sm:text-4xl">
                  {project.name}{" "}
                  <span className="text-muted-foreground">— {project.subtitle}</span>
                </h3>
                <p className="mt-4 leading-relaxed text-muted-foreground">{project.overview}</p>

                <h4 className="eyebrow mt-7 text-muted-foreground">Key features</h4>
                <ul className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-2">
                  {project.features.map((f) => (
                    <li key={f} className="flex gap-2.5 text-sm">
                      <Check className="mt-0.5 size-4 shrink-0 text-brand-cyan" aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>

                <h4 className="eyebrow mt-7 text-muted-foreground">Technologies used</h4>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <li
                      key={t}
                      className="rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-sm"
                    >
                      {t}
                    </li>
                  ))}
                </ul>

                <p className="mt-6 text-sm text-muted-foreground">
                  <span className="font-medium text-foreground">Project focus: </span>
                  {project.focus}
                </p>

                <div className="mt-7">
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
                    >
                      <Github className="size-4" /> View on GitHub
                    </a>
                  ) : (
                    <button
                      type="button"
                      disabled
                      className="inline-flex min-h-12 cursor-not-allowed items-center gap-2 rounded-full border border-dashed border-border px-6 text-sm font-semibold text-muted-foreground"
                    >
                      <Github className="size-4" /> GitHub — Coming Soon
                    </button>
                  )}
                </div>
              </div>
            </article>
          </Reveal>
        ))}

        <Reveal>
          <div className="grid gap-4 sm:grid-cols-3">
            {upcomingProjectAreas.map((area) => (
              <div
                key={area}
                className="flex items-center gap-4 rounded-2xl border border-dashed border-border p-5 text-muted-foreground"
              >
                <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-border">
                  <Plus className="size-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="font-display text-foreground">{area}</p>
                  <p className="text-sm">More projects coming soon</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
