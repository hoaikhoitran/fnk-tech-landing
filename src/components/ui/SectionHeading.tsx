import { motion } from "motion/react";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  /** Use light text for dark sections. */
  tone?: "dark" | "light";
  align?: "left" | "center";
  className?: string;
}

/** Reusable, animated heading block: eyebrow → title → description. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  tone = "dark",
  align = "left",
  className,
}: SectionHeadingProps) {
  const isLight = tone === "light";

  return (
    <motion.div
      variants={stagger(0.1)}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className={cn(
        "flex max-w-2xl flex-col gap-5",
        align === "center" && "mx-auto items-center text-center",
        className,
      )}
    >
      {eyebrow && (
        <motion.span
          variants={fadeUp}
          className={cn(
            "font-mono text-xs uppercase tracking-[0.3em]",
            isLight ? "text-paper/50" : "text-ink/45",
          )}
        >
          {eyebrow}
        </motion.span>
      )}

      <motion.h2
        variants={fadeUp}
        className={cn(
          "text-balance text-4xl font-semibold leading-[1.05] tracking-display sm:text-5xl lg:text-[3.5rem]",
          isLight ? "text-paper" : "text-ink",
        )}
      >
        {title}
      </motion.h2>

      {description && (
        <motion.p
          variants={fadeUp}
          className={cn(
            "text-pretty text-base leading-relaxed sm:text-lg",
            isLight ? "text-paper/60" : "text-ink/60",
          )}
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  );
}
