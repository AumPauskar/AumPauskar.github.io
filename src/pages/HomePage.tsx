import { Link } from "react-router-dom";
import {
  ArrowRight,
  Award,
  Code2,
  Compass,
  FolderGit2,
  Sparkles,
} from "lucide-react";
import { Spotlight } from "@/components/ui/spotlight";
import { BackgroundBeams } from "@/components/ui/background-beams";
import { BackgroundGradient } from "@/components/ui/background-gradient";
import { MovingBorderButton } from "@/components/ui/moving-border";
import { HoverBorderGradient } from "@/components/ui/hover-border-gradient";
import {
  Highlight,
  TextGenerateEffect,
} from "@/components/ui/text-generate-effect";
import { HoverEffect, type HoverEffectItem } from "@/components/ui/card-hover-effect";

const quickExplore: HoverEffectItem[] = [
  {
    title: "Skills & Tech Stack",
    description:
      "Explore 40+ languages, frameworks, cloud platforms, and hardware tools I build with.",
    link: "/skills",
    icon: <Code2 className="h-6 w-6 text-cyan-500" />,
    meta: "Explore skills →",
  },
  {
    title: "Certificates",
    description:
      "Credentials and certifications synced dynamically from my certificates repository.",
    link: "/certificates",
    icon: <Award className="h-6 w-6 text-violet-500" />,
    meta: "View certificates →",
  },
  {
    title: "Learning Roadmaps",
    description:
      "Structured paths across Software Engineering, Web Dev, IoT, and Cloud Computing.",
    link: "/roadmap",
    icon: <Compass className="h-6 w-6 text-emerald-500" />,
    meta: "Browse roadmaps →",
  },
  {
    title: "GitHub Projects",
    description:
      "Open-source repositories, experiments, and full-stack builds on GitHub.",
    href: "https://github.com/AumPauskar",
    icon: <FolderGit2 className="h-6 w-6 text-amber-500" />,
    meta: "Visit GitHub ↗",
  },
];

export function HomePage() {
  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative flex min-h-[78vh] w-full flex-col items-center justify-center overflow-hidden px-4 py-20">
        <div className="pointer-events-none absolute inset-0 bg-aceternity-grid [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]" />
        <Spotlight
          className="-top-40 left-0 md:left-60 md:-top-20 text-cyan-400/70 dark:text-white"
        />
        <BackgroundBeams className="opacity-70 dark:opacity-90" />

        <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center">
          {/* Glowing Avatar */}
          <BackgroundGradient containerClassName="rounded-full mb-8">
            <img
              src="/avatar.png"
              alt="Aum Pauskar"
              className="h-32 w-32 rounded-full object-cover bg-background"
            />
          </BackgroundGradient>

          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-neutral-200 dark:border-white/[0.14] bg-white/70 dark:bg-neutral-900/70 px-3.5 py-1 text-xs font-medium text-neutral-700 dark:text-neutral-300 backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-cyan-500" />
            <span>IoT • Python • Full Stack Developer</span>
          </div>

          <h1 className="bg-gradient-to-b from-neutral-950 via-neutral-800 to-neutral-500 dark:from-white dark:via-neutral-200 dark:to-neutral-500 bg-clip-text text-4xl font-bold tracking-tight text-transparent sm:text-6xl md:text-7xl">
            Hi, I&apos;m <Highlight className="text-neutral-950 dark:text-white">Aum Pauskar</Highlight>
          </h1>

          <TextGenerateEffect
            words="Driven and creative professional passionate about solving complex problems."
            className="mt-6 max-w-2xl text-base sm:text-lg md:text-xl text-neutral-600 dark:text-neutral-300"
          />

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link to="/about">
              <MovingBorderButton>
                More About Me <ArrowRight className="h-4 w-4" />
              </MovingBorderButton>
            </Link>

            <Link to="/skills">
              <HoverBorderGradient as="span">
                Explore Skills
              </HoverBorderGradient>
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Explore Section */}
      <section className="mx-auto max-w-6xl px-4 pb-20">
        <div className="mb-4 text-center">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Explore My Work
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Jump straight into my skills, certifications, roadmaps, and open-source projects.
          </p>
        </div>

        <HoverEffect
          items={quickExplore}
          layoutId="home-explore-hover"
          className="lg:grid-cols-4"
        />
      </section>
    </div>
  );
}
