import { ArrowDown, ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import portrait from "@/assets/chinmay-jindal-portrait.jpg.asset.json";
import { profile } from "@/lib/site-content";

const EASE = [0.22, 1, 0.36, 1] as const;

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 32 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease: EASE },
});

const stats = [
  { value: "25+", label: "MUN conferences" },
  { value: "8.67", label: "Current CGPA" },
  { value: "10+", label: "College societies & event teams" },
];

// Fixed positions: random values would differ between server and browser renders.
const shapes = [
  { top: "14%", left: "6%", size: 10, rot: "0deg", delay: "0s", kind: "dot" },
  { top: "30%", left: "46%", size: 16, rot: "45deg", delay: "1.5s", kind: "square" },
  { top: "72%", left: "38%", size: 8, rot: "0deg", delay: "3s", kind: "dot" },
  { top: "20%", left: "88%", size: 22, rot: "12deg", delay: "0.8s", kind: "ring" },
  { top: "84%", left: "92%", size: 12, rot: "45deg", delay: "2.2s", kind: "square" },
  { top: "62%", left: "4%", size: 26, rot: "0deg", delay: "4s", kind: "ring" },
] as const;

const socials = [
  { label: "LinkedIn", href: profile.linkedin, icon: Linkedin },
  { label: "GitHub", href: profile.github, icon: Github },
  { label: "Email", href: `mailto:${profile.email}`, icon: Mail },
];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const blobY = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const photoY = useTransform(scrollYProgress, [0, 1], [0, -60]);

  return (
    <section
      id="home"
      ref={ref}
      aria-label="Introduction"
      className="relative flex min-h-dvh items-center overflow-hidden pt-28 pb-16 lg:pt-32"
    >
      {/* Backdrop: grid, drifting colour, floating shapes */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="grid-lines absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_78%)]" />
        <motion.div style={{ y: blobY }} className="absolute inset-0">
          <div className="blob top-[8%] right-[6%] size-[26rem] bg-[var(--blob-a)]" />
          <div className="blob right-[22%] bottom-[4%] size-[22rem] bg-[var(--blob-b)] [animation-delay:-6s]" />
          <div className="blob top-[30%] -left-24 size-[24rem] bg-[var(--blob-c)] [animation-delay:-11s]" />
        </motion.div>
        {shapes.map((s, i) => (
          <span
            key={i}
            className={`float-slow absolute hidden sm:block ${
              s.kind === "dot"
                ? "rounded-full bg-brand-cyan/70"
                : s.kind === "ring"
                  ? "rounded-full border border-brand-violet/60"
                  : "border border-primary/60"
            }`}
            style={{
              top: s.top,
              left: s.left,
              width: s.size,
              height: s.size,
              animationDelay: s.delay,
              ["--rot" as string]: s.rot,
            }}
          />
        ))}
      </div>

      {/* Side rail, as on an editorial cover */}
      <div
        aria-hidden="true"
        className="absolute top-28 bottom-10 left-6 hidden w-10 flex-col items-center justify-between border-r border-border pr-6 2xl:flex"
      >
        <span className="eyebrow rotate-180 whitespace-nowrap text-muted-foreground [writing-mode:vertical-rl]">
          {profile.statement}
        </span>
        <span className="eyebrow rotate-180 whitespace-nowrap text-muted-foreground [writing-mode:vertical-rl]">
          © {new Date().getFullYear()}
        </span>
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:gap-10">
        <div className="min-w-0">
          <h1 className="font-display font-semibold">
            <span className="block overflow-hidden pb-[0.08em] leading-[0.82]">
              <motion.span
                className="block text-[clamp(5.5rem,19vw,14rem)] tracking-[-0.05em]"
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1, ease: EASE }}
              >
                Hi,
              </motion.span>
            </span>
            <motion.span
              {...rise(0.25)}
              className="mt-4 block text-[clamp(2rem,6.2vw,4.5rem)] leading-[1.05] sm:mt-2 sm:ml-[14%]"
            >
              I'm <span className="text-gradient">Chinmay Jindal</span>
            </motion.span>
          </h1>

          <div className="sm:ml-[14%]">
            <motion.p {...rise(0.4)} className="eyebrow mt-6 leading-relaxed text-brand-cyan">
              {profile.title}
            </motion.p>
            <motion.p
              {...rise(0.5)}
              className="mt-4 font-display text-xl text-balance sm:text-2xl"
            >
              “{profile.tagline}”
            </motion.p>
            <motion.p
              {...rise(0.6)}
              className="mt-4 max-w-xl leading-relaxed text-muted-foreground"
            >
              {profile.intro}
            </motion.p>

            <motion.div {...rise(0.7)} className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="bg-gradient-brand inline-flex min-h-12 items-center gap-2 rounded-full px-6 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-glow)] transition-transform hover:-translate-y-0.5"
              >
                Explore My Work <ArrowRight className="size-4" />
              </a>
              {profile.cvUrl ? (
                <a
                  href={profile.cvUrl}
                  download
                  className="inline-flex min-h-12 items-center gap-2 rounded-full border border-border bg-surface px-6 text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
                >
                  <Download className="size-4" /> Download CV
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  title="CV coming soon"
                  className="inline-flex min-h-12 cursor-not-allowed items-center gap-2 rounded-full border border-dashed border-border bg-surface px-6 text-sm font-semibold text-muted-foreground"
                >
                  <Download className="size-4" /> Download CV
                  <span className="rounded-full bg-muted px-2 py-0.5 text-[0.65rem] tracking-wider uppercase">
                    Soon
                  </span>
                </button>
              )}
              <ul className="flex items-center gap-2 sm:ml-2">
                {socials.map(({ label, href, icon: Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      aria-label={label}
                      {...(href.startsWith("http")
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="inline-flex size-12 items-center justify-center rounded-full border border-border bg-surface text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                    >
                      <Icon className="size-[1.1rem]" />
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          <motion.dl
            {...rise(0.85)}
            className="mt-12 grid grid-cols-3 gap-4 border-t border-border pt-8 sm:gap-8"
          >
            {stats.map((s) => (
              <div key={s.label} className="min-w-0">
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <span className="mark font-display text-3xl font-semibold sm:text-5xl">
                    {s.value}
                  </span>
                  <span className="eyebrow mt-3 block text-[0.62rem] leading-relaxed text-muted-foreground sm:text-[0.7rem]">
                    {s.label}
                  </span>
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* Portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.3, ease: EASE }}
          style={{ y: photoY }}
          className="relative mx-auto w-full max-w-sm lg:max-w-none"
        >
          <div
            aria-hidden="true"
            className="absolute -top-5 -right-5 h-2/3 w-2/3 rounded-[2rem] border border-brand-cyan/40"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-5 -left-5 h-1/2 w-1/2 rounded-[2rem] border border-brand-violet/40"
          />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-border bg-card shadow-[var(--shadow-glow)]">
            <img
              src={portrait.url}
              alt="Portrait of Chinmay Jindal"
              width={960}
              height={1200}
              fetchPriority="high"
              className="size-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-linear-to-t from-background/80 via-transparent to-transparent"
            />
            <div className="glass absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-2xl px-4 py-3">
              <div className="min-w-0">
                <p className="truncate font-display text-sm font-semibold">Chinmay Jindal</p>
                <p className="truncate text-xs text-muted-foreground">
                  B.Tech Computer Engineering · Thapar
                </p>
              </div>
              <span className="relative flex size-2.5 shrink-0">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand-cyan opacity-60" />
                <span className="relative inline-flex size-2.5 rounded-full bg-brand-cyan" />
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      <a
        href="#about"
        className="eyebrow absolute bottom-5 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-muted-foreground transition-colors hover:text-foreground lg:inline-flex"
      >
        Discover more <ArrowDown className="size-3.5 animate-bounce" />
      </a>
    </section>
  );
}
