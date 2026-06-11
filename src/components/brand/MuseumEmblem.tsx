import { motion, useReducedMotion, type Variants } from "motion/react";
import { cn } from "@/lib/utils";

interface MuseumEmblemProps {
  className?: string;
}

/**
 * Large, stroke-drawn museum emblem used as a closing flourish.
 * Each line draws in sequence when scrolled into view.
 */
const drawVariants: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: (i: number) => ({
    pathLength: 1,
    opacity: 1,
    transition: {
      pathLength: { duration: 1.1, delay: i * 0.14, ease: [0.16, 1, 0.3, 1] },
      opacity: { duration: 0.25, delay: i * 0.14 },
    },
  }),
};

const lines = [
  "M30 70 L100 25 L170 70", // pediment
  "M34 79 H166", // lintel
  "M52 82 V140", // column 1
  "M84 82 V140", // column 2
  "M116 82 V140", // column 3
  "M148 82 V140", // column 4
  "M40 146 H160", // base
];

export function MuseumEmblem({ className }: MuseumEmblemProps) {
  const reduced = useReducedMotion();

  return (
    <motion.svg
      viewBox="0 0 200 160"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("h-auto w-full", className)}
      initial={reduced ? "visible" : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
      aria-hidden="true"
    >
      {lines.map((d, i) => (
        <motion.path key={d} d={d} custom={i} variants={drawVariants} />
      ))}
    </motion.svg>
  );
}
