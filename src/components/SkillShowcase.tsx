import { Link } from "react-router-dom";
import { ArrowLeft, ExternalLink, FolderCode } from "lucide-react";
import { CardSpotlight } from "@/components/ui/card-spotlight";
import { HoverBorderGradient } from "@/components/ui/hover-border-gradient";

export type SkillProject = {
  name: string;
  description: string;
  link?: string;
};

export function SkillShowcase({
  title,
  description,
  projects,
  showLinks = true,
}: {
  title: string;
  description?: string;
  projects?: SkillProject[];
  showLinks?: boolean;
}) {
  return (
    <div className="container mx-auto max-w-6xl px-4 py-14">
      <Link to="/skills" className="inline-block mb-6">
        <HoverBorderGradient as="span" className="px-4 py-2 text-xs">
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Skills</span>
        </HoverBorderGradient>
      </Link>

      <div className="mb-10 space-y-3">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="max-w-3xl text-base sm:text-lg leading-relaxed text-muted-foreground">
            {description}
          </p>
        )}
      </div>

      {projects && projects.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <CardSpotlight
              key={project.name}
              className="flex flex-col justify-between"
            >
              <div>
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/15 to-violet-500/15 border border-cyan-500/20">
                  <FolderCode className="h-5 w-5 text-cyan-500" />
                </div>
                <h2 className="text-xl font-bold tracking-tight">
                  {project.name}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>
              </div>

              {showLinks && project.link && (
                <div className="mt-6 pt-2">
                  <HoverBorderGradient
                    as="a"
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 text-xs"
                  >
                    <span>View Project</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </HoverBorderGradient>
                </div>
              )}
            </CardSpotlight>
          ))}
        </div>
      ) : (
        <CardSpotlight className="max-w-2xl py-8">
          <p className="text-sm text-muted-foreground">
            {description
              ? "Projects and detailed case studies for this skill are being curated."
              : `Projects and notes for ${title} will appear here soon.`}
          </p>
          <div className="mt-5">
            <HoverBorderGradient
              as="a"
              href="https://github.com/AumPauskar"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 text-xs"
            >
              <span>Browse GitHub</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </HoverBorderGradient>
          </div>
        </CardSpotlight>
      )}
    </div>
  );
}
