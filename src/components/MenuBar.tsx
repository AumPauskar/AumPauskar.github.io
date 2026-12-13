import { Link } from "react-router-dom";
import { FloatingNav, type FloatingNavItem } from "@/components/ui/floating-navbar";
import { ModeToggle } from "./mode-toggle";

const navLinks: FloatingNavItem[] = [
  { to: "/", text: "Home" },
  { to: "/about", text: "About Me" },
  { href: "https://github.com/AumPauskar", text: "Projects" },
  { to: "/skills", text: "Skills" },
  { to: "/certificates", text: "Certificates" },
  { to: "/roadmap", text: "Roadmap" },
  { href: "http://aumpauskar.github.io/blog/", text: "Blog" },
  { to: "/contact", text: "Contact" },
];

export function MenuBar() {
  return (
    <FloatingNav
      navItems={navLinks}
      brand={
        <Link
          to="/"
          className="flex items-center gap-2 pl-1 pr-2 text-sm font-semibold tracking-tight text-neutral-900 dark:text-white"
        >
          <img
            src="/avatar.png"
            alt="Aum Pauskar"
            className="h-7 w-7 rounded-full object-cover ring-1 ring-neutral-300 dark:ring-white/20"
          />
          <span className="hidden sm:inline">Aum Pauskar</span>
        </Link>
      }
      rightSlot={<ModeToggle />}
    />
  );
}
