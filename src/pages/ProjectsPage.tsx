import { FolderGit2, ExternalLink } from "lucide-react";
import { CardSpotlight } from "@/components/ui/card-spotlight";
import { HoverBorderGradient } from "@/components/ui/hover-border-gradient";

export function ProjectsPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-14">
      <div className="mb-10 space-y-3 text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          My Projects
        </h1>
        <p className="text-base text-muted-foreground">
          Explore my repositories, experiments, and open-source work on GitHub.
        </p>
      </div>

      <CardSpotlight className="text-center py-12">
        <FolderGit2 className="mx-auto mb-4 h-12 w-12 text-cyan-500" />
        <h2 className="text-2xl font-bold">GitHub Repositories</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
          All my latest projects and source code are hosted on GitHub.
        </p>
        <div className="mt-6 flex justify-center">
          <HoverBorderGradient
            as="a"
            href="https://github.com/AumPauskar"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Open GitHub</span>
            <ExternalLink className="h-4 w-4" />
          </HoverBorderGradient>
        </div>
      </CardSpotlight>
    </div>
  );
}
