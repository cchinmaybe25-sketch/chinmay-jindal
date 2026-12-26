import { BrainCircuit, Cpu, GraduationCap, Users } from "lucide-react";
import { aboutParagraphs, profile } from "@/lib/site-content";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

const qualities = [
  { title: "Technology & Innovation", icon: Cpu },
  { title: "Analytical Thinking", icon: BrainCircuit },
  { title: "Leadership & Communication", icon: Users },
  { title: "Continuous Learning", icon: GraduationCap },
];

export function About() {
  const [lead, ...rest] = aboutParagraphs;
  return (
    <Section id="about" index="01" label="About me" title="Beyond the Code">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
        <Reveal className="space-y-5">
          <p className="font-display text-xl leading-snug sm:text-2xl">{lead}</p>
          {rest.map((p) => (
            <p key={p} className="leading-relaxed text-muted-foreground">
              {p}
            </p>
          ))}
        </Reveal>
        <div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {qualities.map(({ title, icon: Icon }, i) => (
              <li key={title}>
                <Reveal delay={i * 0.08} className="h-full">
                  <div className="glass glow-card flex h-full flex-col gap-8 rounded-2xl p-6">
                    <span className="inline-flex size-11 items-center justify-center rounded-xl border border-border text-brand-cyan">
                      <Icon className="size-5" />
                    </span>
                    <h3 className="text-lg font-medium text-balance">{title}</h3>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
          <Reveal delay={0.3}>
            <p className="mt-8 border-l-2 border-primary pl-5 font-display text-xl sm:text-2xl">
              <span className="text-gradient">{profile.statement}</span>
            </p>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
