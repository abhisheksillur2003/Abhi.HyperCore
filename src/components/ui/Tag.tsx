import * as React from "react";
import { cn } from "@/lib/utils";

/** Monospace tech tag used for stacks and categories. */
export function Tag({ className, children, ...props }: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border border-line bg-black/40 px-2.5 py-1 font-mono text-xs text-cool-gray transition-colors hover:border-slate-800 hover:text-white",
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}
