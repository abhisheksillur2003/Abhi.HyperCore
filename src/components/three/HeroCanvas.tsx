"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { StaticFallback } from "./StaticFallback";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useTheme } from "@/hooks/useTheme";

// Lazy-load the WebGL scene: ssr disabled, only fetched client-side.
const HeroScene = dynamic(() => import("./HeroScene"), {
  ssr: false,
  loading: () => <StaticFallback />,
});

/**
 * Client boundary that decides whether to mount the 3D scene at all:
 *  - Never under reduced-motion (shows the CSS fallback).
 *  - Only once the hero is on screen (IntersectionObserver), so it doesn't
 *    cost anything if the user never sees it / scrolls past instantly.
 */
export function HeroCanvas() {
  const reduced = usePrefersReducedMotion();
  const { theme } = useTheme();
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (reduced) return;
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(Boolean(entry?.isIntersecting)),
      { rootMargin: "120px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [reduced]);

  return (
    <div ref={ref} className="absolute inset-0">
      {!reduced && inView ? <HeroScene theme={theme} /> : <StaticFallback />}
    </div>
  );
}
