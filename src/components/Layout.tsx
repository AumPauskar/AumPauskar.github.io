import { MenuBar } from "./MenuBar";
import { Outlet } from "react-router-dom";

export function Layout() {
  return (
    <div className="relative flex min-h-screen flex-col bg-background text-foreground overflow-x-clip">
      {/* Subtle Aceternity dot background with radial mask */}
      <div className="pointer-events-none fixed inset-0 z-0 bg-aceternity-dots opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]" />

      <MenuBar />

      <main className="relative z-10 flex-grow w-full">
        <Outlet />
      </main>

      <footer className="relative z-10 border-t border-neutral-200/70 dark:border-white/[0.08] py-6 text-center text-xs text-muted-foreground">
        <div className="container mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2 max-w-6xl">
          <span>© {new Date().getFullYear()} Aum Pauskar</span>
          <span className="text-neutral-500 dark:text-neutral-400">
            Built with React, Tailwind CSS &amp; Aceternity UI
          </span>
        </div>
      </footer>
    </div>
  );
}
