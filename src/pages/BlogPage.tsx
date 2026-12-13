import { BookOpen, ExternalLink } from "lucide-react";
import { CardSpotlight } from "@/components/ui/card-spotlight";
import { HoverBorderGradient } from "@/components/ui/hover-border-gradient";

export function BlogPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-14">
      <div className="mb-10 space-y-3 text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Blog</h1>
        <p className="text-base text-muted-foreground">
          Technical write-ups, notes, and deep dives.
        </p>
      </div>

      <CardSpotlight className="text-center py-12">
        <BookOpen className="mx-auto mb-4 h-12 w-12 text-violet-500" />
        <h2 className="text-2xl font-bold">Aum&apos;s Blogging Site</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
          Read my articles and programming guides over on the blog.
        </p>
        <div className="mt-6 flex justify-center">
          <HoverBorderGradient
            as="a"
            href="http://aumpauskar.github.io/blog/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Visit Blog</span>
            <ExternalLink className="h-4 w-4" />
          </HoverBorderGradient>
        </div>
      </CardSpotlight>
    </div>
  );
}
