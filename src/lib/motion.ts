import type { Variants, Transition } from "framer-motion";

/**
 * Centralized motion tokens — physics-based easings and durations shared
 * across the site so animation feels like one intentional system.
 */

export const EASE = {
  outExpo: [0.16, 1, 0.3, 1] as const,
  inOutQuart: [0.76, 0, 0.24, 1] as const,
  outBack: [0.34, 1.56, 0.64, 1] as const,
};

export const DURATION = {
  fast: 0.2,
  base: 0.5,
  slow: 0.8,
};

export const springSoft: Transition = {
  type: "spring",
  stiffness: 120,
  damping: 20,
  mass: 0.6,
};

export const springSnappy: Transition = {
  type: "spring",
  stiffness: 350,
  damping: 30,
};

/** Fade + rise reveal, used by the <Reveal> component. */
export const revealVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.slow, ease: EASE.outExpo },
  },
};

/** Container that staggers its children. */
export const staggerContainer = (stagger = 0.08, delay = 0): Variants => ({
  hidden: {},
  visible: {
    transition: { staggerChildren: stagger, delayChildren: delay },
  },
});

/** Child of a stagger container. */
export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.base, ease: EASE.outExpo },
  },
};

/** Word-by-word text reveal. */
export const textRevealWord: Variants = {
  hidden: { opacity: 0, y: "0.4em" },
  visible: {
    opacity: 1,
    y: "0em",
    transition: { duration: 0.7, ease: EASE.outExpo },
  },
};
