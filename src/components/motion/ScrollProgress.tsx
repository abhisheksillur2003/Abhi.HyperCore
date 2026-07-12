"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/** Fixed top progress bar tracking page scroll. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed top-0 left-0 z-[60] h-px w-full origin-left bg-gradient-to-r from-azure via-accent to-violet"
    />
  );
}
