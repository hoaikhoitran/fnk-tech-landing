import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { fadeUp, stagger } from "@/lib/motion";
import { assets, hero, site } from "@/data/site";
import { cn } from "@/lib/utils";

export function Hero() {
  // The background video fades in shortly after mount so the first paint stays
  // crisp and the reveal feels intentional rather than abrupt.
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setVideoReady(true), 450);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <section
      id="tham-quan"
      className="relative flex min-h-screen flex-col justify-end overflow-hidden bg-ink-deep text-paper"
    >
      {/* Background video */}
      <div className="absolute inset-0">
        <video
          className={cn(
            "h-full w-full object-cover transition-opacity duration-[1400ms] ease-out",
            videoReady ? "opacity-100" : "opacity-0",
          )}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={assets.images.specimen}
          onCanPlay={() => setVideoReady(true)}
        >
          <source src={assets.heroVideo} type="video/mp4" />
        </video>
        {/* Legibility overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-ink-deep via-ink-deep/45 to-ink-deep/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-deep/70 via-transparent to-transparent" />
      </div>

      {/* Brand triade — top left */}
      <Container className="relative z-10 pt-28 lg:pt-32">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="flex flex-col gap-3"
        >
          <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.32em] text-paper/70">
            {site.brandWords.map((word, index) => (
              <span key={word} className="flex items-center gap-3">
                {index > 0 && <span className="text-paper/30">/</span>}
                {word}
              </span>
            ))}
          </div>
          <p className="max-w-md text-sm leading-relaxed text-paper/55">
            {site.tagline}
          </p>
        </motion.div>
      </Container>

      {/* Main hero block */}
      <Container className="relative z-10 grid gap-12 pb-16 pt-16 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-8 lg:pb-20">
        {/* Headline + CTA */}
        <motion.div
          variants={stagger(0.12, 0.35)}
          initial="hidden"
          animate="visible"
          className="flex flex-col gap-7"
        >
          <motion.h1
            variants={fadeUp}
            className="text-balance text-5xl font-semibold leading-[0.98] tracking-display sm:text-6xl lg:text-7xl xl:text-8xl"
          >
            {hero.headline}
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="max-w-lg text-pretty text-base leading-relaxed text-paper/70 sm:text-lg"
          >
            {hero.description}
          </motion.p>

          <motion.div variants={fadeUp}>
            <a
              href="#kham-pha"
              className="group inline-flex items-center gap-3 rounded-full bg-paper px-7 py-3.5 text-sm font-medium tracking-tight text-ink transition-colors duration-300 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-paper/60 focus-visible:ring-offset-2 focus-visible:ring-offset-ink-deep"
            >
              {hero.cta}
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </motion.div>
        </motion.div>

        {/* Specimen card */}
        <motion.aside
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.7 }}
          className="w-full max-w-sm justify-self-start rounded-2xl border border-paper/15 bg-ink-deep/40 p-2.5 backdrop-blur-md lg:justify-self-end"
        >
          <div className="overflow-hidden rounded-xl bg-paper/[0.04]">
            <img
              src={hero.specimen.image}
              alt={`Mẫu vật ${hero.specimen.name}`}
              className="aspect-[4/3] w-full object-contain p-3"
              loading="eager"
            />
          </div>
          <div className="flex flex-col gap-4 p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold tracking-tight">
                  {hero.specimen.name}
                </h2>
                <p className="mt-1 font-mono text-[0.7rem] uppercase tracking-wider text-paper/50">
                  {hero.specimen.period} · {hero.specimen.age}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 border-t border-paper/10 pt-4">
              {hero.specimen.stats.map((stat) => (
                <div key={stat.label} className="flex flex-col gap-1">
                  <span className="font-mono text-[0.65rem] uppercase tracking-wider text-paper/45">
                    {stat.label}
                  </span>
                  <span className="text-lg font-medium tracking-tight">
                    {stat.value}
                  </span>
                </div>
              ))}
            </div>

            <a
              href="#trien-lam"
              className="group inline-flex items-center justify-between rounded-lg border border-paper/15 px-4 py-2.5 text-sm transition-colors hover:border-paper/40 hover:bg-paper/5"
            >
              {hero.specimen.cta}
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </motion.aside>
      </Container>

      {/* Scroll hint */}
      <motion.a
        href="#kham-pha"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="relative z-10 mx-auto mb-8 flex flex-col items-center gap-2 text-paper/50 transition-colors hover:text-paper"
        aria-label={hero.scroll}
      >
        <span className="font-mono text-[0.65rem] uppercase tracking-[0.3em]">
          {hero.scroll}
        </span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="h-4 w-4" />
        </motion.span>
      </motion.a>
    </section>
  );
}
