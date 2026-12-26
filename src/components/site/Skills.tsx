import {
  BarChart3,
  Bot,
  BrainCircuit,
  Clock,
  Database,
  Layers,
  LineChart,
  MessagesSquare,
  Mic,
  Puzzle,
  Sheet,
  Sigma,
  Sparkles,
  Users,
} from "lucide-react";
import type { ComponentType } from "react";
import {
  SiC,
  SiCplusplus,
  SiCss,
  SiGit,
  SiHtml5,
  SiNodedotjs,
  SiNumpy,
  SiPython,
  SiReact,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

type Icon = ComponentType<{ className?: string; "aria-hidden"?: "true" }>;
type Skill = { name: string; icon: Icon };

const categories: { title: string; skills: Skill[] }[] = [
  {
    title: "Programming Languages",
    skills: [
      { name: "C", icon: SiC },
      { name: "C++", icon: SiCplusplus },
      { name: "Python", icon: SiPython },
      { name: "SQL", icon: Database },
    ],
  },
  {
    title: "Data Analytics & Data Science",
    skills: [
      { name: "NumPy", icon: SiNumpy },
      { name: "MS Excel", icon: Sheet },
      { name: "Data Science", icon: LineChart },
      { name: "Data Analysis", icon: BarChart3 },
    ],
  },
  {
    title: "Artificial Intelligence & Machine Learning",
    skills: [
      { name: "Machine Learning", icon: BrainCircuit },
      { name: "Generative AI", icon: Sparkles },
    ],
  },
  {
    title: "Web Development",
    skills: [
      { name: "HTML5", icon: SiHtml5 },
      { name: "CSS3", icon: SiCss },
      { name: "React.js", icon: SiReact },
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Full-Stack Development", icon: Layers },
    ],
  },
  {
    title: "Tools & Technologies",
    skills: [
      { name: "Git & GitHub", icon: SiGit },
      { name: "MATLAB", icon: Sigma },
      { name: "Visual Studio Code", icon: VscVscode },
    ],
  },
  {
    title: "Soft Skills",
    skills: [
      { name: "Leadership & Teamwork", icon: Users },
      { name: "Communication & Public Speaking", icon: Mic },
      { name: "Problem-Solving & Critical Thinking", icon: Puzzle },
      { name: "Debating & Negotiation", icon: MessagesSquare },
      { name: "Time Management", icon: Clock },
    ],
  },
];

const categoryIcons: Icon[] = [SiCplusplus, BarChart3, Bot, SiReact, SiGit, Users];

export function Skills() {
  return (
    <Section
      id="skills"
      index="04"
      label="Skills"
      title="Skills & Expertise"
      intro="The languages, tools, and strengths I'm working with and building on."
    >
      <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {categories.map((cat, i) => {
          const CatIcon = categoryIcons[i] ?? Layers;
          return (
            <li key={cat.title}>
              <Reveal delay={(i % 3) * 0.08} className="h-full">
                <article className="glass glow-card group relative h-full overflow-hidden rounded-3xl p-6">
                  <CatIcon
                    aria-hidden="true"
                    className="absolute -top-4 -right-4 size-28 text-foreground/[0.04] transition-colors duration-500 group-hover:text-primary/15"
                  />
                  <p className="eyebrow text-brand-cyan">0{i + 1}</p>
                  <h3 className="mt-3 text-xl font-medium text-balance">{cat.title}</h3>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {cat.skills.map(({ name, icon: SkillIcon }) => (
                      <li
                        key={name}
                        className="inline-flex items-center gap-2 rounded-full border border-border bg-background/50 px-3.5 py-2 text-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-cyan hover:text-brand-cyan hover:shadow-[0_0_20px_-6px_var(--brand-cyan)]"
                      >
                        <SkillIcon className="size-4 shrink-0" aria-hidden="true" />
                        {name}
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
