import { useState } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { ArrowLeft, ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils";
import { roadmaps } from "@/data/roadmaps";
import { Timeline, type TimelineEntry } from "@/components/ui/timeline";
import { CardSpotlight } from "@/components/ui/card-spotlight";
import { HoverBorderGradient } from "@/components/ui/hover-border-gradient";

export function RoadmapDetail() {
  const { track } = useParams<{ track: string }>();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const currentRoadmap = track && roadmaps[track as keyof typeof roadmaps];

  if (!currentRoadmap) {
    return <Navigate to="/roadmap" replace />;
  }

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const timelineData: TimelineEntry[] = currentRoadmap.items.map((item) => {
    const isExpanded = expandedId === item.id;
    const Icon = item.icon;

    return {
      id: item.id,
      title: item.title,
      content: (
        <CardSpotlight
          className={cn(
            "cursor-pointer transition-all",
            isExpanded && "ring-1 ring-cyan-500/60"
          )}
          onClick={() => toggleExpand(item.id)}
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/15 to-violet-500/15 border border-cyan-500/20 text-cyan-500">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </div>
            <ChevronDown
              className={cn(
                "h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 mt-1",
                isExpanded && "rotate-180 text-cyan-500"
              )}
            />
          </div>

          <AnimatePresence initial={false}>
            <motion.div
              initial={false}
              animate={{ opacity: 1 }}
              className="mt-5 pt-4 border-t border-neutral-200/70 dark:border-white/[0.08]"
            >
              <h4 className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Key Topics
              </h4>
              <div className="flex flex-wrap gap-2">
                {item.topics.map((topic) => (
                  <span
                    key={topic}
                    className="inline-flex items-center rounded-full border border-neutral-200 dark:border-white/[0.12] bg-neutral-100/80 dark:bg-neutral-900/80 px-3 py-1 text-xs font-medium text-neutral-800 dark:text-neutral-200"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </CardSpotlight>
      ),
    };
  });

  return (
    <div className="container mx-auto max-w-5xl px-4 py-12">
      <div className="mb-10">
        <Link to="/roadmap" className="inline-block mb-6">
          <HoverBorderGradient as="span" className="px-4 py-2 text-xs">
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Roadmaps</span>
          </HoverBorderGradient>
        </Link>

        <div className="text-center space-y-3">
          <h1 className="text-4xl font-bold tracking-tight capitalize sm:text-5xl">
            {currentRoadmap.title}
          </h1>
          <p className="mx-auto max-w-2xl text-base text-muted-foreground">
            {currentRoadmap.description}
          </p>
        </div>
      </div>

      <Timeline data={timelineData} />
    </div>
  );
}
