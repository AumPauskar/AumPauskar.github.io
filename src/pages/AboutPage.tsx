import { Link } from "react-router-dom";
import { Cpu, GraduationCap, Layers, Terminal, ArrowRight } from "lucide-react";
import { BackgroundGradient } from "@/components/ui/background-gradient";
import { CardSpotlight } from "@/components/ui/card-spotlight";
import { BentoGrid, BentoGridItem } from "@/components/ui/bento-grid";
import { HoverBorderGradient } from "@/components/ui/hover-border-gradient";

export function AboutPage() {
  const highlights = [
    {
      title: "IoT & Hardware Systems",
      description:
        "Designing connected solutions with microcontrollers, sensors, Arduino, and Raspberry Pi.",
      icon: <Cpu className="h-5 w-5 text-cyan-500" />,
      header: (
        <div className="flex h-24 w-full items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/15 via-sky-500/10 to-transparent border border-cyan-500/20">
          <Cpu className="h-9 w-9 text-cyan-500/80" />
        </div>
      ),
    },
    {
      title: "Python & Automation",
      description:
        "Building data pipelines, bots, backends, and ML experiments with clean Python code.",
      icon: <Terminal className="h-5 w-5 text-violet-500" />,
      header: (
        <div className="flex h-24 w-full items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/15 via-purple-500/10 to-transparent border border-violet-500/20">
          <Terminal className="h-9 w-9 text-violet-500/80" />
        </div>
      ),
    },
    {
      title: "Full Stack Web Development",
      description:
        "Crafting responsive interfaces and scalable APIs using React, TypeScript, Node.js, and Cloud.",
      icon: <Layers className="h-5 w-5 text-emerald-500" />,
      header: (
        <div className="flex h-24 w-full items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500/15 via-teal-500/10 to-transparent border border-emerald-500/20">
          <Layers className="h-9 w-9 text-emerald-500/80" />
        </div>
      ),
    },
  ];

  return (
    <div className="container mx-auto max-w-6xl px-4 py-14 space-y-16">
      {/* Main Headings */}
      <div className="text-center space-y-3">
        <span className="inline-block rounded-full border border-neutral-200 dark:border-white/[0.14] bg-white/70 dark:bg-neutral-900/70 px-3.5 py-1 text-xs font-medium text-cyan-600 dark:text-cyan-400">
          About Me
        </span>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Hello world
        </h1>
        <p className="text-lg text-muted-foreground">Aum Pauskar here!</p>
      </div>

      {/* Main Content Section (2-column layout) */}
      <div className="grid grid-cols-1 gap-8 md:grid-cols-3 items-start">
        {/* Left Column (Image & Education) */}
        <CardSpotlight className="md:col-span-1 flex flex-col items-center text-center">
          <BackgroundGradient containerClassName="rounded-2xl w-full max-w-[240px] mx-auto">
            <img
              src="/profile.png"
              alt="Aum Pauskar"
              className="w-full rounded-[13px] object-cover bg-background"
            />
          </BackgroundGradient>

          <ul className="mt-6 w-full space-y-2.5 text-sm text-muted-foreground text-left">
            <li className="flex items-center gap-2.5 rounded-xl border border-neutral-200/70 dark:border-white/[0.08] bg-neutral-50/70 dark:bg-neutral-900/60 px-3 py-2">
              <GraduationCap className="h-4 w-4 text-cyan-500 shrink-0" />
              <span>Studied in KV2 Belagavi</span>
            </li>
            <li className="flex items-center gap-2.5 rounded-xl border border-neutral-200/70 dark:border-white/[0.08] bg-neutral-50/70 dark:bg-neutral-900/60 px-3 py-2">
              <GraduationCap className="h-4 w-4 text-violet-500 shrink-0" />
              <span>CSE &apos;25 GIT</span>
            </li>
          </ul>
        </CardSpotlight>

        {/* Right Column (Bio) */}
        <CardSpotlight className="md:col-span-2 flex flex-col justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">About me</h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              I am a driven and creative professional with a passion for solving
              complex problems and delivering innovative solutions. With a
              diverse background in IOT, Python, Full Stack web development... I
              bring a unique perspective and a wealth of experience to every
              project I work on. Whether I am developing cutting edge
              technology, leading cross-functional teams, or collaborating with
              clients and partners, I am always striving to push the boundaries
              of what is possible and make a positive impact in the world. In my
              free time, I enjoy coding, music and staying active in the
              programming community.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/skills">
              <HoverBorderGradient as="span">
                View Skills <ArrowRight className="h-4 w-4" />
              </HoverBorderGradient>
            </Link>
            <Link to="/contact">
              <HoverBorderGradient as="span">
                Get in Touch
              </HoverBorderGradient>
            </Link>
          </div>
        </CardSpotlight>
      </div>

      {/* Bento Highlights */}
      <BentoGrid>
        {highlights.map((item) => (
          <BentoGridItem
            key={item.title}
            title={item.title}
            description={item.description}
            header={item.header}
            icon={item.icon}
          />
        ))}
      </BentoGrid>
    </div>
  );
}
