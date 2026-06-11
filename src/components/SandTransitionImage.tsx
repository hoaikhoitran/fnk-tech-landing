import { useEffect, useId, useState } from "react";
import { AnimatePresence, usePresence, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

interface SandTransitionImageProps {
  src: string;
  alt: string;
  className?: string;
  /** `contain` keeps the full specimen visible (museum exhibit); `cover` fills. */
  fit?: "contain" | "cover";
}

const DISSOLVE_SCALE = 64;
const DURATION_MS = 850;

/** easeOutCubic — fast settle, soft tail. */
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

/**
 * A single image layer. When mounted it materialises from displaced "sand";
 * when removed (AnimatePresence) it dissolves back. The displacement amount is
 * driven by a small requestAnimationFrame tween and fed into an SVG
 * feDisplacementMap filter for a grainy, organic transition.
 */
function SandFrame({
  src,
  alt,
  reduced,
  fit,
}: {
  src: string;
  alt: string;
  reduced: boolean;
  fit: "contain" | "cover";
}) {
  const [isPresent, safeToRemove] = usePresence();
  const filterId = `sand-${useId().replace(/:/g, "")}`;
  const [scale, setScale] = useState(reduced ? 0 : DISSOLVE_SCALE);
  const [opacity, setOpacity] = useState(reduced ? 1 : 0);

  useEffect(() => {
    if (reduced) {
      setScale(0);
      setOpacity(isPresent ? 1 : 0);
      if (!isPresent) safeToRemove?.();
      return;
    }

    const fromScale = isPresent ? DISSOLVE_SCALE : 0;
    const toScale = isPresent ? 0 : DISSOLVE_SCALE;
    const fromOpacity = isPresent ? 0 : 1;
    const toOpacity = isPresent ? 1 : 0;

    let raf = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / DURATION_MS);
      const eased = easeOutCubic(progress);
      setScale(fromScale + (toScale - fromScale) * eased);
      setOpacity(fromOpacity + (toOpacity - fromOpacity) * eased);

      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      } else if (!isPresent) {
        safeToRemove?.();
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [isPresent, reduced, safeToRemove]);

  return (
    <div className="absolute inset-0" style={{ opacity }}>
      <svg className="absolute h-0 w-0" aria-hidden="true">
        <filter
          id={filterId}
          x="-20%"
          y="-20%"
          width="140%"
          height="140%"
          colorInterpolationFilters="sRGB"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.012 0.015"
            numOctaves={2}
            seed={8}
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale={scale}
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </svg>
      <img
        src={src}
        alt={alt}
        draggable={false}
        loading="lazy"
        className={cn(
          "h-full w-full select-none",
          // `contain` + inner padding keeps the whole specimen visible like an exhibit.
          fit === "contain" ? "object-contain p-5 sm:p-8" : "object-cover",
        )}
        style={{ filter: `url(#${filterId})` }}
      />
    </div>
  );
}

/**
 * Crossfades between images with a "sand dissolve" filter transition.
 * Swap `src` to trigger the effect; the previous frame dissolves out while the
 * new one materialises in.
 */
export function SandTransitionImage({
  src,
  alt,
  className,
  fit = "contain",
}: SandTransitionImageProps) {
  const reduced = useReducedMotion() ?? false;

  return (
    <div className={cn("relative overflow-hidden", className)}>
      <AnimatePresence>
        <SandFrame key={src} src={src} alt={alt} reduced={reduced} fit={fit} />
      </AnimatePresence>
    </div>
  );
}
