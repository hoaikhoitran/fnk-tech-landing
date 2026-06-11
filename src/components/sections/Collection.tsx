import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Container } from "@/components/ui/Container";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";
import { collection } from "@/data/site";

export function Collection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Subtle parallax drift for the overlapping pterodactyl.
  const rawY = useTransform(scrollYProgress, [0, 1], [60, -80]);
  const y = reduced ? 0 : rawY;

  return (
    <section
      ref={sectionRef}
      id="hoc-hoi"
      className="relative overflow-hidden bg-ink-deep py-24 text-paper lg:py-36"
    >
      {/* Overlapping pterodactyl — drifts on scroll, overflows the section edge */}
      <motion.img
        src={collection.image}
        alt="Thằn lằn bay tiền sử"
        style={{ y }}
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-16 z-0 w-[clamp(280px,42vw,640px)] select-none opacity-80 drop-shadow-2xl sm:-right-6 lg:-top-24 lg:opacity-90"
      />
      {/* Fade the image into the dark background */}
      <div className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-l from-transparent via-ink-deep/30 to-ink-deep" />

      <Container className="relative z-10">
        <motion.div
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="flex max-w-2xl flex-col gap-6"
        >
          <motion.span
            variants={fadeUp}
            className="font-mono text-xs uppercase tracking-[0.3em] text-paper/50"
          >
            {collection.eyebrow}
          </motion.span>

          <motion.h2
            variants={fadeUp}
            className="text-balance text-4xl font-semibold leading-[1.05] tracking-display sm:text-5xl lg:text-6xl"
          >
            {collection.title}
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="max-w-md text-pretty text-base leading-relaxed text-paper/60 sm:text-lg"
          >
            {collection.description}
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-wrap gap-3 pt-2">
            {collection.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-paper/20 px-4 py-2 text-xs font-medium uppercase tracking-wider text-paper/70"
              >
                {tag}
              </span>
            ))}
          </motion.div>
        </motion.div>

        {/* Large statement */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="mt-20 max-w-4xl text-balance text-3xl font-semibold leading-[1.1] tracking-display text-paper/90 sm:text-4xl lg:mt-28 lg:text-5xl"
        >
          {collection.statement}
        </motion.p>
      </Container>
    </section>
  );
}
