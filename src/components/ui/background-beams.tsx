import React from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

const beamPaths = [
  "M-380 -189C-380 -189 -312 216 152 343C616 470 684 875 684 875",
  "M-352 -213C-352 -213 -284 192 180 319C644 446 712 851 712 851",
  "M-324 -237C-324 -237 -256 168 208 295C672 422 740 827 740 827",
  "M-296 -261C-296 -261 -228 144 236 271C700 398 768 803 768 803",
  "M-268 -285C-268 -285 -200 120 264 247C728 374 796 779 796 779",
  "M-240 -309C-240 -309 -172 96 292 223C756 350 824 755 824 755",
  "M-212 -333C-212 -333 -144 72 320 199C784 326 852 731 852 731",
  "M-184 -357C-184 -357 -116 48 348 175C812 302 880 707 880 707",
  "M-156 -381C-156 -381 -88 24 376 151C840 278 908 683 908 683",
  "M-128 -405C-128 -405 -60 0 404 127C868 254 936 659 936 659",
  "M-100 -429C-100 -429 -32 -24 432 103C896 230 964 635 964 635",
  "M-72 -453C-72 -453 -4 -48 460 79C924 206 992 611 992 611",
  "M-44 -477C-44 -477 24 -72 488 55C952 182 1020 587 1020 587",
  "M-16 -501C-16 -501 52 -96 516 31C980 158 1048 563 1048 563",
  "M12 -525C12 -525 80 -120 544 7C1008 134 1076 539 1076 539",
];

export const BackgroundBeams = React.memo(function BackgroundBeams({
  className,
}: {
  className?: string;
}) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 flex h-full w-full items-center justify-center overflow-hidden [mask-repeat:no-repeat] [mask-size:40px]",
        className
      )}
    >
      <svg
        className="pointer-events-none absolute z-0 h-full w-full"
        width="100%"
        height="100%"
        viewBox="0 0 696 316"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {beamPaths.map((path, index) => (
          <path
            key={`beam-base-${index}`}
            d={path}
            stroke="url(#beam-base-gradient)"
            strokeOpacity="0.14"
            strokeWidth="0.6"
          />
        ))}
        {beamPaths.map((path, index) => (
          <motion.path
            key={`beam-anim-${index}`}
            d={path}
            stroke={`url(#beam-grad-${index % 3})`}
            strokeOpacity="0.45"
            strokeWidth="0.8"
            strokeDasharray="120 420"
            initial={{ strokeDashoffset: 540 }}
            animate={{ strokeDashoffset: -540 }}
            transition={{
              duration: 7 + (index % 5) * 1.4,
              repeat: Infinity,
              ease: "linear",
              delay: index * 0.4,
            }}
          />
        ))}
        <defs>
          <linearGradient
            id="beam-base-gradient"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="currentColor" stopOpacity="0" />
            <stop offset="50%" stopColor="currentColor" stopOpacity="0.5" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="beam-grad-0" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#18CCFC" stopOpacity="0" />
            <stop offset="50%" stopColor="#18CCFC" />
            <stop offset="100%" stopColor="#6344F5" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="beam-grad-1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6344F5" stopOpacity="0" />
            <stop offset="50%" stopColor="#6344F5" />
            <stop offset="100%" stopColor="#AE48FF" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="beam-grad-2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0" />
            <stop offset="50%" stopColor="#22D3EE" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
});
