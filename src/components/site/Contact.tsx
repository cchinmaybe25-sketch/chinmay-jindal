import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import {
  ArrowUpRight,
  CheckCircle2,
  Github,
  Instagram,
  Linkedin,
  Loader2,
  Mail,
  Send,
  TriangleAlert,
} from "lucide-react";
import { useState, type FormEvent } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { submitContact } from "@/lib/contact.functions";
import { contactSchema } from "@/lib/contact-schema";
import { profile } from "@/lib/site-content";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

const channels = [
  {
    group: "Professional contact",
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: Mail,
  },
  {
    group: "Professional profile",
    label: "LinkedIn",
    value: "chinmay-jindal",
    href: profile.linkedin,
    icon: Linkedin,
  },
  {
    group: "Developer profile",
    label: "GitHub",
    value: "chinmayjindal2007",
    href: profile.github,
    icon: Github,
  },
  {
    group: "Social media",
    label: "Instagram",
    value: profile.instagramHandle,
    href: profile.instagram,
    icon: Instagram,
  },
];

const empty = { name: "", email: "", subject: "", message: "", trap: "" };
type Field = "name" | "email" | "subject" | "message";

export function Contact() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState<"idle" | "sent" | "failed">("idle");
  const send = useServerFn(submitContact);

  const mutation = useMutation({
    mutationFn: send,
    onSuccess: (result) => {
      if (result.ok) {
        setStatus("sent");
        setValues(empty);
      } else {
        setStatus("failed");
      }
    },
    onError: () => setStatus("failed"),
  });

  const set = (field: keyof typeof empty, value: string) =>
    setValues((v) => ({ ...v, [field]: value }));

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (mutation.isPending) return;
    setStatus("idle");
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const next: Partial<Record<Field, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (key === "name" || key === "email" || key === "subject" || key === "message") {
          next[key] ??= issue.message;
        }
      }
      setErrors(next);
      return;
    }
    setErrors({});
    mutation.mutate({ data: parsed.data });
  };

  const fieldError = (field: Field) =>
    errors[field] ? (
      <p id={`${field}-error`} className="mt-1.5 text-sm text-destructive">
        {errors[field]}
      </p>
    ) : null;

  const describe = (field: Field) =>
    errors[field] ? { "aria-invalid": true, "aria-describedby": `${field}-error` } : {};

  return (
    <Section
      id="contact"
      index="07"
      label="Contact"
      title="Let's Connect"
      intro="I'm always open to connecting with like-minded individuals, exploring new opportunities, collaborating on innovative projects, and discussing technology, AI, and development."
    >
      <div className="grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12">
        <Reveal>
          <ul className="grid gap-4">
            {channels.map(({ group, label, value, href, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(href.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="glass glow-card group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 rounded-2xl p-5"
                >
                  <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="eyebrow block text-[0.65rem] text-muted-foreground">
                      {group}
                    </span>
                    <span className="mt-1 block font-display font-medium">{label}</span>
                    <span className="block truncate text-sm text-muted-foreground">{value}</span>
                  </span>
                  <ArrowUpRight
                    className="size-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={onSubmit} noValidate className="glass rounded-3xl p-6 sm:p-8">
            <h3 className="text-2xl font-medium">Send a message</h3>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div>
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  name="name"
                  autoComplete="name"
                  maxLength={100}
                  value={values.name}
                  onChange={(e) => set("name", e.target.value)}
                  className="mt-2 h-12 bg-background/50"
                  {...describe("name")}
                />
                {fieldError("name")}
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  maxLength={255}
                  value={values.email}
                  onChange={(e) => set("email", e.target.value)}
                  className="mt-2 h-12 bg-background/50"
                  {...describe("email")}
                />
                {fieldError("email")}
              </div>
              <div className="sm:col-span-2">
                <Label htmlFor="subject">Subject</Label>
                <Input
                  id="subject"
                  name="subject"
                  maxLength={150}
                  value={values.subject}
                  onChange={(e) => set("subject", e.target.value)}
                  className="mt-2 h-12 bg-background/50"
                  {...describe("subject")}
                />
                {fieldError("subject")}
              </div>
              <div className="sm:col-span-2">
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  name="message"
                  rows={6}
                  maxLength={2000}
                  value={values.message}
                  onChange={(e) => set("message", e.target.value)}
                  className="mt-2 bg-background/50"
                  {...describe("message")}
                />
                {fieldError("message")}
              </div>
              {/* Hidden from people; bots that fill it are stored but not forwarded. */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="company">Company</label>
                <input
                  id="company"
                  name="company"
                  tabIndex={-1}
                  autoComplete="off"
                  value={values.trap}
                  onChange={(e) => set("trap", e.target.value)}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={mutation.isPending}
              className="bg-gradient-brand mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full px-7 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-glow)] transition-transform hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-70 sm:w-auto"
            >
              {mutation.isPending ? (
                <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              ) : (
                <Send className="size-4" aria-hidden="true" />
              )}
              {mutation.isPending ? "Sending…" : "Send Message"}
            </button>

            <div aria-live="polite" className="mt-4">
              {status === "sent" ? (
                <p className="flex items-start gap-2 text-sm text-brand-cyan">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                  Thank you — your message has been sent.
                </p>
              ) : null}
              {status === "failed" ? (
                <p className="flex items-start gap-2 text-sm text-destructive">
                  <TriangleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                  Your message could not be sent. Please try again, or email me directly.
                </p>
              ) : null}
            </div>
          </form>
        </Reveal>
      </div>

      <Reveal>
        <p className="mt-16 text-center font-display text-2xl text-balance sm:text-4xl">
          Let's connect, collaborate, and create{" "}
          <span className="text-gradient">something impactful together!</span>
        </p>
      </Reveal>
    </Section>
  );
}
