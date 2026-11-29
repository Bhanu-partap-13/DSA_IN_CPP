import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const learningPillars = [
  "Learn by building",
  "C++ fundamentals",
  "Object-oriented design",
  "Data structures",
  "Problem solving",
];

function MarqueeSequence({ hidden = false }) {
  return (
    <div
      className="flex shrink-0 items-center gap-12 pr-12 sm:gap-16 sm:pr-16 lg:gap-20 lg:pr-20"
      aria-hidden={hidden || undefined}
    >
      {learningPillars.map((item, index) => (
        <span
          key={item}
          className={
            index === 0
              ? "whitespace-nowrap text-xs font-semibold uppercase tracking-[0.2em] text-slate-600 dark:text-blue-200"
              : "whitespace-nowrap text-sm font-semibold text-slate-500 dark:text-slate-500"
          }
        >
          {item}
        </span>
      ))}
    </div>
  );
}

function LearningMarquee() {
  const containerRef = useRef(null);
  const trackRef = useRef(null);
  const tweenRef = useRef(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        tweenRef.current = gsap.to(trackRef.current, {
          xPercent: -50,
          duration: 28,
          ease: "none",
          repeat: -1,
          force3D: true,
        });

        return () => {
          tweenRef.current = null;
        };
      });

      return () => media.revert();
    },
    { scope: containerRef }
  );

  const pauseMarquee = () => tweenRef.current?.pause();
  const resumeMarquee = () => tweenRef.current?.resume();

  return (
    <section className="overflow-hidden border-b border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-900/40">
      <div
        ref={containerRef}
        className="relative overflow-hidden py-6"
        onMouseEnter={pauseMarquee}
        onMouseLeave={resumeMarquee}
        aria-label="Learning pillars"
      >
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-slate-50 to-transparent dark:from-slate-950 sm:w-28" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-slate-50 to-transparent dark:from-slate-950 sm:w-28" />

        <div ref={trackRef} className="flex w-max will-change-transform">
          <MarqueeSequence />
          <MarqueeSequence hidden />
        </div>
      </div>
    </section>
  );
}

export default LearningMarquee;
