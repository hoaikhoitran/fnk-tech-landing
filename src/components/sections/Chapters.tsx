import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SandTransitionImage } from "@/components/SandTransitionImage";
import { useAutoCycle } from "@/hooks/useAutoCycle";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";
import { chapters } from "@/data/site";
import { cn } from "@/lib/utils";

export function Chapters() {
  const { index, goTo, setPaused } = useAutoCycle(chapters.items.length);
  const active = chapters.items[index];

  return (
    <section id="trien-lam" className="bg-paper py-24 lg:py-36">
      <Container className="flex flex-col gap-14">
        <motion.div
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="flex flex-col gap-4"
        >
          <motion.span
            variants={fadeUp}
            className="font-mono text-xs uppercase tracking-[0.3em] text-ink/45"
          >
            {chapters.eyebrow} {active.id}
          </motion.span>
          <motion.h2
            variants={fadeUp}
            className="max-w-3xl text-balance text-4xl font-semibold leading-[1.05] tracking-display sm:text-5xl lg:text-6xl"
          >
            {chapters.title}
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="max-w-xl text-pretty text-base leading-relaxed text-ink/55 sm:text-lg"
          >
            {chapters.description}
          </motion.p>
        </motion.div>

        <div
          className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-16"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Chapter list */}
          <ul className="flex flex-col">
            {chapters.items.map((chapter, i) => {
              const isActive = i === index;
              return (
                <li key={chapter.id}>
                  <button
                    type="button"
                    onClick={() => goTo(i)}
                    aria-current={isActive}
                    className="group flex w-full items-center gap-5 border-t border-ink/10 py-5 text-left transition-colors last:border-b last:border-ink/10"
                  >
                    <span
                      className={cn(
                        "font-mono text-xs tabular-nums transition-colors",
                        isActive ? "text-ink" : "text-ink/35",
                      )}
                    >
                      {chapter.id}
                    </span>
                    <span
                      className={cn(
                        "flex-1 text-lg font-medium tracking-tight transition-colors sm:text-xl",
                        isActive ? "text-ink" : "text-ink/45 group-hover:text-ink/70",
                      )}
                    >
                      {chapter.name}
                    </span>
                    <ArrowUpRight
                      className={cn(
                        "h-5 w-5 shrink-0 transition-all duration-300",
                        isActive
                          ? "translate-x-0 text-ink opacity-100"
                          : "-translate-x-2 text-ink/40 opacity-0 group-hover:translate-x-0 group-hover:opacity-100",
                      )}
                    />
                  </button>

                  {/* Active progress bar */}
                  {isActive && (
                    <motion.div layout className="h-px w-full overflow-hidden bg-ink/10">
                      <motion.div
                        key={chapter.id}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 4.2, ease: "linear" }}
                        style={{ originX: 0 }}
                        className="h-full bg-ink"
                      />
                    </motion.div>
                  )}
                </li>
              );
            })}
          </ul>

          {/* Active chapter image — museum exhibit panel (full specimen visible) */}
          <div className="overflow-hidden rounded-2xl border border-ink/10 bg-gradient-to-b from-white to-[#f1f1f0]">
            <SandTransitionImage
              src={active.image}
              alt={active.name}
              fit="contain"
              className="aspect-[4/3] w-full"
            />
            {/* Placard caption */}
            <div className="flex items-center gap-4 border-t border-ink/10 px-6 py-4">
              <span className="font-mono text-[0.7rem] uppercase tracking-[0.3em] text-ink/40">
                {chapters.eyebrow} {active.id}
              </span>
              <span className="text-base font-medium tracking-tight text-ink sm:text-lg">
                {active.name}
              </span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
