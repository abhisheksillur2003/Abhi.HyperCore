"use client";

import { useEffect, useRef, useState } from "react";

interface MousePosition {
  /** Normalized -1..1 relative to viewport center. */
  nx: number;
  ny: number;
  /** Raw client pixels. */
  x: number;
  y: number;
}

/**
 * Track the pointer position, normalized around the viewport center.
 * Uses a rAF throttle to stay cheap.
 */
export function useMousePosition(): MousePosition {
  const [pos, setPos] = useState<MousePosition>({ nx: 0, ny: 0, x: 0, y: 0 });
  const frame = useRef<number | null>(null);

  useEffect(() => {
    const onMove = (event: MouseEvent) => {
      if (frame.current !== null) return;
      frame.current = requestAnimationFrame(() => {
        const nx = (event.clientX / window.innerWidth) * 2 - 1;
        const ny = (event.clientY / window.innerHeight) * 2 - 1;
        setPos({ nx, ny, x: event.clientX, y: event.clientY });
        frame.current = null;
      });
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      if (frame.current !== null) cancelAnimationFrame(frame.current);
    };
  }, []);

  return pos;
}
