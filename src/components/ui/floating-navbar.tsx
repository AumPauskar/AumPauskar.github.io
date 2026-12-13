import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

export type FloatingNavItem = {
  text: string;
  to?: string;
  href?: string;
  icon?: React.ReactNode;
};

export function FloatingNav({
  navItems,
  brand,
  rightSlot,
  className,
}: {
  navItems: FloatingNavItem[];
  brand?: React.ReactNode;
  rightSlot?: React.ReactNode;
  className?: string;
}) {
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (to?: string) => {
    if (!to) return false;
    if (to === "/") return pathname === "/";
    return pathname === to || pathname.startsWith(`${to}/`);
  };

  return (
    <>
      <header className="sticky top-4 z-50 w-full px-4">
        <div
          className={cn(
            "mx-auto flex max-w-5xl items-center justify-between rounded-full border border-neutral-200/80 dark:border-white/[0.14] bg-white/80 dark:bg-neutral-950/80 px-3 py-2 shadow-[0_8px_32px_-8px_rgba(0,0,0,0.12)] dark:shadow-[0_8px_32px_-8px_rgba(0,0,0,0.6)] backdrop-blur-xl",
            className
          )}
        >
          {/* Brand / Mobile Trigger */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors"
              aria-label="Open navigation menu"
            >
              <Menu className="h-4 w-4" />
            </button>
            {brand}
          </div>

          {/* Desktop Floating Nav Items */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const active = isActive(item.to);

              if (item.to) {
                return (
                  <Link
                    key={item.text}
                    to={item.to}
                    className={cn(
                      "relative px-3.5 py-1.5 text-sm font-medium rounded-full transition-colors",
                      active
                        ? "text-neutral-950 dark:text-white"
                        : "text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white"
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="aceternity-nav-pill"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                        className="absolute inset-0 rounded-full bg-neutral-200/80 dark:bg-white/[0.12] border border-neutral-300/60 dark:border-white/[0.15]"
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-1.5">
                      {item.text}
                    </span>
                  </Link>
                );
              }

              return (
                <a
                  key={item.text}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative px-3.5 py-1.5 text-sm font-medium rounded-full text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white transition-colors inline-flex items-center gap-1"
                >
                  {item.text}
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
                </a>
              );
            })}
          </nav>

          {/* Right Action Slot */}
          <div className="flex items-center gap-2">{rightSlot}</div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm md:hidden"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="fixed inset-y-0 left-0 z-50 w-72 border-r border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 p-6 shadow-2xl md:hidden flex flex-col"
            >
              <div className="flex items-center justify-between pb-6 border-b border-neutral-200 dark:border-neutral-800">
                <span className="text-base font-bold tracking-tight">
                  Aum Pauskar
                </span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-300"
                  aria-label="Close navigation menu"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <nav className="mt-6 flex flex-col gap-1.5">
                {navItems.map((item) => {
                  const active = isActive(item.to);
                  if (item.to) {
                    return (
                      <Link
                        key={item.text}
                        to={item.to}
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          "flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition-colors",
                          active
                            ? "bg-neutral-900 text-white dark:bg-white dark:text-neutral-950"
                            : "text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-900"
                        )}
                      >
                        {item.text}
                      </Link>
                    );
                  }
                  return (
                    <a
                      key={item.text}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors"
                    >
                      <span>{item.text}</span>
                      <ArrowUpRight className="h-4 w-4 opacity-70" />
                    </a>
                  );
                })}
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
