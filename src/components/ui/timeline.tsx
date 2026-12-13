import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";

export type TimelineEntry = {
  id: string;
  title: string;
  content: React.ReactNode;
};

export function Timeline({ data }: { data: TimelineEntry[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (!ref.current) return;
    const updateHeight = () => {
      if (ref.current) {
        setHeight(ref.current.getBoundingClientRect().height);
      }
    };
    updateHeight();
    const observer = new ResizeObserver(updateHeight);
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [data]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 20%", "end 70%"],
  });

  const heightTransform = useTransform(scrollYProgress, [0, 1], [0, height]);
  const opacityTransform = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

  return (
    <div className="w-full font-sans" ref={containerRef}>
      <div ref={ref} className="relative max-w-5xl mx-auto pb-16">
        {data.map((item, index) => (
          <div
            key={item.id}
            className="flex justify-start pt-10 md:pt-16 md:gap-10"
          >
            <div className="sticky flex flex-col md:flex-row z-20 items-center top-28 self-start max-w-xs lg:max-w-sm md:w-full">
              <div className="h-10 absolute left-3 md:left-3 w-10 rounded-full bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 flex items-center justify-center shadow-sm">
                <div className="h-3.5 w-3.5 rounded-full bg-gradient-to-tr from-cyan-500 to-violet-500" />
              </div>
              <div className="hidden md:block md:pl-20">
                <span className="text-xs font-mono uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
                  Stage {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="text-xl md:text-3xl font-bold text-neutral-800 dark:text-neutral-200 mt-1">
                  {item.title}
                </h3>
              </div>
            </div>

            <div className="relative pl-16 pr-2 md:pl-4 w-full">
              <div className="md:hidden mb-4">
                <span className="text-xs font-mono uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
                  Stage {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="text-2xl font-bold text-neutral-800 dark:text-neutral-200">
                  {item.title}
                </h3>
              </div>
              {item.content}
            </div>
          </div>
        ))}

        <div
          style={{ height: `${height}px` }}
          className="absolute md:left-8 left-8 top-0 overflow-hidden w-[2px] bg-[linear-gradient(to_bottom,var(--tw-gradient-stops))] from-transparent from-[0%] via-neutral-200 dark:via-neutral-800 to-transparent to-[99%] [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)]"
        >
          <motion.div
            style={{
              height: heightTransform,
              opacity: opacityTransform,
            }}
            className="absolute inset-x-0 top-0 w-[2px] bg-gradient-to-t from-purple-500 via-cyan-500 to-transparent from-[0%] via-[15%] rounded-full"
          />
        </div>
      </div>
    </div>
  );
}
