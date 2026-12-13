import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

export type HoverEffectItem = {
  id?: string;
  title: string;
  description?: string;
  link?: string;
  href?: string;
  icon?: React.ReactNode;
  meta?: string;
  badge?: string;
};

export function HoverEffect({
  items,
  className,
  cardClassName,
  layoutId = "hoverBackground",
}: {
  items: HoverEffectItem[];
  className?: string;
  cardClassName?: string;
  layoutId?: string;
}) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div
      className={cn(
        "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 py-6",
        className
      )}
    >
      {items.map((item, idx) => {
        const inner = (
          <div
            className={cn(
              "rounded-2xl h-full w-full p-5 overflow-hidden bg-white/80 dark:bg-neutral-950/90 border border-neutral-200 dark:border-white/[0.12] group-hover:border-neutral-300 dark:group-hover:border-white/[0.28] relative z-20 transition-colors duration-200 shadow-sm",
              cardClassName
            )}
          >
            <div className="relative z-50 h-full flex flex-col">
              {item.icon && (
                <div className="mb-3 text-neutral-800 dark:text-neutral-200">
                  {item.icon}
                </div>
              )}
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-neutral-900 dark:text-zinc-100 font-bold tracking-tight">
                  {item.title}
                </h4>
                {item.badge && (
                  <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 shrink-0">
                    {item.badge}
                  </span>
                )}
              </div>
              {item.description && (
                <p className="mt-2 text-neutral-600 dark:text-zinc-400 tracking-wide leading-relaxed text-sm flex-1">
                  {item.description}
                </p>
              )}
              {item.meta && (
                <div className="mt-4 pt-3 border-t border-neutral-100 dark:border-white/[0.08] text-xs font-medium text-neutral-500 dark:text-neutral-400">
                  {item.meta}
                </div>
              )}
            </div>
          </div>
        );

        const wrapperProps = {
          className: "relative group block p-2 h-full w-full",
          onMouseEnter: () => setHoveredIndex(idx),
          onMouseLeave: () => setHoveredIndex(null),
        };

        const highlight = (
          <AnimatePresence>
            {hoveredIndex === idx && (
              <motion.span
                className="absolute inset-0 h-full w-full bg-neutral-200/80 dark:bg-slate-800/[0.85] block rounded-3xl"
                layoutId={layoutId}
                initial={{ opacity: 0 }}
                animate={{
                  opacity: 1,
                  transition: { duration: 0.15 },
                }}
                exit={{
                  opacity: 0,
                  transition: { duration: 0.15, delay: 0.2 },
                }}
              />
            )}
          </AnimatePresence>
        );

        if (item.link) {
          return (
            <Link key={item.id ?? `${item.title}-${idx}`} to={item.link} {...wrapperProps}>
              {highlight}
              {inner}
            </Link>
          );
        }

        if (item.href) {
          return (
            <a
              key={item.id ?? `${item.title}-${idx}`}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              {...wrapperProps}
            >
              {highlight}
              {inner}
            </a>
          );
        }

        return (
          <div key={item.id ?? `${item.title}-${idx}`} {...wrapperProps}>
            {highlight}
            {inner}
          </div>
        );
      })}
    </div>
  );
}
