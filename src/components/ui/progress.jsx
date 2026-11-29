import React from "react";
import { cn } from "../../lib/utils";

function Progress({ value = 0, className, indicatorClassName, ...props }) {
  const normalizedValue = Math.min(100, Math.max(0, value));

  return (
    <div
      className={cn(
        "h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800",
        className
      )}
      role="progressbar"
      aria-valuemin="0"
      aria-valuemax="100"
      aria-valuenow={normalizedValue}
      {...props}
    >
      <div
        className={cn("h-full rounded-full bg-violet-600 transition-all", indicatorClassName)}
        style={{ width: `${normalizedValue}%` }}
      />
    </div>
  );
}

export { Progress };
