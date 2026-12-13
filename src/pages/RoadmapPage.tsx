import { BookOpen, Cloud, Cpu, Globe } from "lucide-react";
import { roadmaps } from "@/data/roadmaps";
import { HoverEffect, type HoverEffectItem } from "@/components/ui/card-hover-effect";

const iconMap: Record<string, React.ElementType> = {
  "basic-software-engineering": BookOpen,
  "web-development": Globe,
  iot: Cpu,
  cloud: Cloud,
};

export function RoadmapPage() {
  const items: HoverEffectItem[] = Object.values(roadmaps).map((track) => {
    const Icon = iconMap[track.id] || BookOpen;
    return {
      id: track.id,
      title: track.title,
      description: track.description,
      link: `/roadmap/${track.id}`,
      badge: `${track.items.length} Stages`,
      meta: "Explore roadmap →",
      icon: (
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/15 to-violet-500/15 border border-cyan-500/20">
          <Icon className="h-6 w-6 text-cyan-500" />
        </div>
      ),
    };
  });

  return (
    <div className="container mx-auto max-w-6xl px-4 py-14">
      <div className="mb-10 space-y-3 text-center">
        <span className="inline-block rounded-full border border-neutral-200 dark:border-white/[0.14] bg-white/70 dark:bg-neutral-900/70 px-3.5 py-1 text-xs font-medium text-cyan-600 dark:text-cyan-400">
          Learning Tracks
        </span>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Choose Your Path
        </h1>
        <p className="mx-auto max-w-2xl text-base text-muted-foreground">
          Select a roadmap to start your learning journey in software engineering.
        </p>
      </div>

      <HoverEffect
        items={items}
        layoutId="roadmap-hover"
        className="md:grid-cols-2 lg:grid-cols-2"
      />
    </div>
  );
}
