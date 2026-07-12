"use client";

import * as React from "react";
import { useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Accent color of the spotlight glow. */
  glow?: string;
}

/**
 * Surface card with a pointer-following radial spotlight and a subtle
 * border highlight. Falls back gracefully to a static surface (the glow
 * simply never activates without pointer movement).
 */
export function SpotlightCard({
  className,
  glow = "rgba(79,140,255,0.14)",
  children,
  ...props
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: -200, y: -200 });
  const [active, setActive] = useState(false);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
      className={cn(
        "group/card relative overflow-hidden rounded-2xl border border-line bg-graphite/40 transition-colors duration-300 hover:border-slate-800",
        className,
      )}
      {...props}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
        style={{
          opacity: active ? 1 : 0,
          background: `radial-gradient(340px circle at ${pos.x}px ${pos.y}px, ${glow}, transparent 70%)`,
        }}
      />
      <div className="relative">{children}</div>
    </div>
  );
}
