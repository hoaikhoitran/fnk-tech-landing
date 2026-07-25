import { AnimatedHeadline } from "@/components/AnimatedHeadline";
import { PillCTA } from "@/components/PillCTA";
import { SpotlightImage } from "@/components/SpotlightImage";
import { mailtoHref } from "@/data/contact";

const HEADLINE = "I build modern landing pages and web experiences that make ideas stand out.";

/**
 * The entire landing page in one full-viewport section: oversized
 * background word, two-layer spotlight image, word-reveal headline and
 * pill CTA. Nothing renders below this — the page is one screen.
 */
export function Hero() {
  return (
    <main className="hero">
      <div className="hero-big-text creator-text-animate" aria-hidden="true">
        <h2>Websites</h2>
      </div>

      <SpotlightImage baseSrc="/assets/hero/hero-base.svg" revealSrc="/assets/hero/hero-reveal.svg" />

      <div className="hero-content">
        <div className="hero-content-inner">
          <AnimatedHeadline text={HEADLINE} className="hero-headline" />
          <PillCTA href={mailtoHref} variant="hero" className="cta-animate">
            Contact me now
          </PillCTA>
        </div>
      </div>
    </main>
  );
}
