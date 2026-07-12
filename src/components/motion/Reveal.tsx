"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { EASE } from "@/lib/motion";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  once?: boolean;
  as?: "div" | "span" | "li";
}

/**
 * Scroll-triggered fade + rise. Respects reduced motion automatically via
 * framer-motion's global MotionConfig (see SmoothScroll provider).
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 24,
  once = true,
  as = "div",
}: RevealProps) {
  const MotionTag = motion[as];
  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: "-80px" }}
      transition={{ duration: 0.8, ease: EASE.outExpo, delay }}
    >
      {children}
    </MotionTag>
  );
}
