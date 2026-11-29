import React from "react";
import { cn } from "../../lib/utils";

function BrandMark({ className }) {
  return (
    <span
      className={cn(
        "relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-[0.9rem] bg-slate-950 shadow-lg shadow-violet-500/20 ring-1 ring-white/10",
        className
      )}
      aria-hidden="true"
    >
      <span className="absolute inset-0 bg-[radial-gradient(circle_at_75%_15%,rgba(167,139,250,0.95),transparent_34%),linear-gradient(145deg,rgba(79,70,229,0.95),rgba(15,23,42,0.2)_62%)] dark:opacity-90" />
      <svg viewBox="0 0 40 40" className="relative h-full w-full text-white" fill="none">
        <path
          d="M11.5 10.5v10.25c0 5.25 2.75 8 8 8H25"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M24.5 11.5h7M28 8v7"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx="11.5" cy="10.5" r="2.25" fill="currentColor" />
      </svg>
    </span>
  );
}

function BrandLogo({ className, showTagline = true, inverse = false }) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <BrandMark />
      <span className="min-w-0">
        <span
          className={cn(
            "font-display block text-[0.95rem] font-semibold tracking-[-0.035em]",
            inverse ? "text-white" : "text-slate-950 dark:text-white"
          )}
        >
          Loopcraft
        </span>
        {showTagline && (
          <span
            className={cn(
              "block text-[0.61rem] font-semibold uppercase tracking-[0.16em]",
              inverse ? "text-zinc-500" : "text-slate-400 dark:text-slate-500"
            )}
          >
            C++ learning studio
          </span>
        )}
      </span>
    </span>
  );
}

export { BrandLogo, BrandMark };
