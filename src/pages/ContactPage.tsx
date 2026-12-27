import {
  SiGithub,
  SiLinkedin,
  SiMaildotru,
  SiMastodon,
  SiX,
} from "react-icons/si";
import { HoverEffect, type HoverEffectItem } from "@/components/ui/card-hover-effect";
import { CardSpotlight } from "@/components/ui/card-spotlight";

export function ContactPage() {
  const contacts: HoverEffectItem[] = [
    {
      title: "GitHub",
      description: "@AumPauskar — Check out my open-source code and repositories.",
      href: "https://github.com/AumPauskar",
      meta: "github.com/AumPauskar ↗",
      icon: (
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-white/[0.1]">
          <SiGithub className="h-5 w-5" />
        </div>
      ),
    },
    {
      title: "LinkedIn",
      description: "Aum Pauskar — Connect with me professionally.",
      href: "https://www.linkedin.com/in/aum-pauskar/",
      meta: "linkedin.com/in/aum-pauskar ↗",
      icon: (
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-white/[0.1] text-sky-500">
          <SiLinkedin className="h-5 w-5" />
        </div>
      ),
    },
    {
      title: "X (Twitter)",
      description: "@AumPauskar — Thoughts, updates, and tech conversations.",
      href: "https://twitter.com/AumPauskar",
      meta: "@AumPauskar ↗",
      icon: (
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-white/[0.1]">
          <SiX className="h-5 w-5" />
        </div>
      ),
    },
    {
      title: "Email",
      description: "aumpauskar.dev@gmail.com — Direct inquiries and collaborations.",
      href: "mailto:aumpauskar.dev@gmail.com",
      meta: "aumpauskar.dev@gmail.com ↗",
      icon: (
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-white/[0.1] text-cyan-500">
          <SiMaildotru className="h-5 w-5" />
        </div>
      ),
    },
    {
      title: "Mastodon",
      description: "@aumpauskar — Find me on the fediverse.",
      href: "https://mastodon.social/@aumpauskar",
      meta: "mastodon.social/@aumpauskar ↗",
      icon: (
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-white/[0.1] text-violet-500">
          <SiMastodon className="h-5 w-5" />
        </div>
      ),
    },
    {
      title: "GitLab",
      description: "@AumPauskar — Explore my projects and contributions.",
      href: "https://gitlab.com/AumPauskar",
      meta: "gitlab.com/AumPauskar ↗",
      icon: (
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-white/[0.1] text-orange-500">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="h-5 w-5"
          >
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" />
            <path d="M12 6c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6zm0 10c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4z" />
          </svg>
        </div>
      ),
    }
  ];

  return (
    <div className="container mx-auto max-w-5xl px-4 py-14">
      <div className="mb-10 space-y-3 text-center">
        <span className="inline-block rounded-full border border-neutral-200 dark:border-white/[0.14] bg-white/70 dark:bg-neutral-900/70 px-3.5 py-1 text-xs font-medium text-cyan-600 dark:text-cyan-400">
          Connect
        </span>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Contact Me
        </h1>
        <p className="mx-auto max-w-xl text-base text-muted-foreground">
          Feel free to reach out through any of the platforms below.
        </p>
      </div>

      <HoverEffect
        items={contacts}
        layoutId="contact-hover"
        className="md:grid-cols-2 lg:grid-cols-3"
      />

      <CardSpotlight className="mt-6 text-center py-6">
        <p className="text-sm text-muted-foreground">
          Prefer email? Reach me directly at{" "}
          <a
            href="mailto:aumpauskar.dev@gmail.com"
            className="font-medium text-cyan-600 dark:text-cyan-400 hover:underline"
          >
            aumpauskar.dev@gmail.com
          </a>
        </p>
      </CardSpotlight>
    </div>
  );
}
