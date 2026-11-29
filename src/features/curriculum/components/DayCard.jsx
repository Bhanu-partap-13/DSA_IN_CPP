import React from "react";
import { Link } from "react-router-dom";
import { FaCheck } from "react-icons/fa";
import { FiArrowUpRight, FiCode } from "react-icons/fi";
import { Card } from "../../../components/ui/card";
import { cn } from "../../../lib/utils";

const DayCard = ({ day, hasContent, exampleCount = 0 }) => {
  const label = day.toString().padStart(2, "0");
  const exampleLabel = `${exampleCount} ${exampleCount === 1 ? "example" : "examples"}`;

  return (
    <Link
      to={hasContent ? `/day/${label}` : "#"}
      aria-disabled={!hasContent}
      aria-label={hasContent ? `Day ${label}, ${exampleLabel}` : `Day ${label}, coming soon`}
      tabIndex={hasContent ? 0 : -1}
      className={cn(
        "group block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950",
        !hasContent && "pointer-events-none"
      )}
    >
      <Card
        className={cn(
          "relative min-h-[148px] overflow-hidden rounded-xl p-4 transition-all duration-300",
          hasContent
            ? "group-hover:-translate-y-1 group-hover:border-violet-300 group-hover:shadow-[0_16px_36px_-22px_rgba(124,58,237,0.55)] dark:group-hover:border-violet-500/50"
            : "opacity-45"
        )}
      >
        <div className="pointer-events-none absolute -bottom-12 -right-10 h-28 w-28 rounded-full bg-violet-500/20 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100" />
        <div className="pointer-events-none absolute inset-x-4 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-violet-500 via-fuchsia-400 to-transparent transition-transform duration-300 group-hover:scale-x-100" />

        <div className="relative flex min-h-[116px] flex-col">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[0.68rem] font-semibold tracking-[0.08em] text-blue-500 dark:text-blue-300">
              DAY
            </span>
            {hasContent && (
              <span
                className="flex h-6 w-6 items-center justify-center rounded-full border border-emerald-500/10 bg-emerald-50 text-[9px] text-emerald-600 dark:border-emerald-400/10 dark:bg-emerald-500/10 dark:text-emerald-300"
                title="Lesson available"
              >
                <FaCheck />
              </span>
            )}
          </div>

          <p className="mt-4 font-display text-2xl font-semibold tracking-[-0.05em] text-slate-900 dark:text-white">
            {label}
          </p>

          <div className="mt-auto flex items-end justify-between gap-3 pt-4">
            <span className="inline-flex items-center gap-1.5 text-[0.7rem] font-medium text-slate-400 transition-colors group-hover:text-slate-600 dark:text-slate-500 dark:group-hover:text-slate-300">
              <FiCode className="text-xs" />
              {exampleLabel}
            </span>
            <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-xs text-slate-400 opacity-70 transition-all duration-300 group-hover:rotate-3 group-hover:border-violet-200 group-hover:bg-violet-50 group-hover:text-violet-600 group-hover:opacity-100 dark:border-slate-700 dark:bg-slate-900 dark:group-hover:border-violet-500/30 dark:group-hover:bg-violet-500/10 dark:group-hover:text-violet-300">
              <FiArrowUpRight />
            </span>
          </div>
        </div>
      </Card>
    </Link>
  );
};

export { DayCard };
export default DayCard;
