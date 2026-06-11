import type { Variants } from "motion/react";

/** Soft, premium easing used across reveals (cubic-bezier). */
export const easeOutExpo: [number, number, number, number] = [0.16, 1, 0.3, 1];

/** Fade + rise, suitable for section content reveals. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: easeOutExpo },
  },
};

/** Parent that staggers its children on reveal. */
export const stagger = (staggerChildren = 0.08, delayChildren = 0): Variants => ({
  hidden: {},
  visible: {
    transition: { staggerChildren, delayChildren },
  },
});

/** Shared viewport config: animate once, when ~25% is on screen. */
export const viewportOnce = { once: true, amount: 0.25 } as const;
