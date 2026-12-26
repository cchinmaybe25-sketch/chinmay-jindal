import { createFileRoute } from "@tanstack/react-router";
import { MotionConfig } from "motion/react";
import { About } from "@/components/site/About";
import { Achievements } from "@/components/site/Achievements";
import { BackToTop } from "@/components/site/BackToTop";
import { Contact } from "@/components/site/Contact";
import { Education } from "@/components/site/Education";
import { Experience } from "@/components/site/Experience";
import { Footer } from "@/components/site/Footer";
import { Hero } from "@/components/site/Hero";
import { Navbar } from "@/components/site/Navbar";
import { Projects } from "@/components/site/Projects";
import { Skills } from "@/components/site/Skills";

const TITLE = "Chinmay Jindal — Data Analyst, AI & ML Enthusiast, Full-Stack Developer";
const DESCRIPTION =
  "Chinmay Jindal's portfolio: data analytics, AI and machine learning, and full-stack development. Transforming data into insights and building intelligent solutions.";

// No og:image here, so hosting can supply the project's social preview.
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Education />
        <Experience />
        <Skills />
        <Projects />
        <Achievements />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </MotionConfig>
  );
}
