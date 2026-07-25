import { useEffect, useRef } from "react";

interface SpotlightImageProps {
  baseSrc: string;
  revealSrc: string;
}

const LERP_FACTOR = 0.1;
const OFFSCREEN = -9999;

/**
 * Two stacked hero image layers with a soft circular "spotlight" around
 * the pointer that reveals the top layer. The reference builds this mask
 * by calling canvas.toDataURL() every animation frame; here the mask is a
 * CSS radial-gradient driven by --x/--y custom properties, updated via
 * requestAnimationFrame — same visual result, no per-frame rasterization.
 */
export function SpotlightImage({ baseSrc, revealSrc }: SpotlightImageProps) {
  const revealRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = revealRef.current;
    if (!el) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    if (!canHover) {
      // No reliable pointer on touch devices — hold a pleasant static
      // partial reveal rather than faking mouse movement or leaving the
      // reveal layer permanently hidden.
      el.style.setProperty("--x", "50%");
      el.style.setProperty("--y", "40%");
      el.style.setProperty("--spotlight-r", "min(55vw, 55vh)");
      return;
    }

    const pointer = { x: OFFSCREEN, y: OFFSCREEN };
    const smooth = { x: OFFSCREEN, y: OFFSCREEN };
    const lerp = reduceMotion ? 1 : LERP_FACTOR;
    let frame = 0;

    function handlePointerMove(event: PointerEvent) {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
    }

    function loop() {
      const rect = el!.getBoundingClientRect();
      smooth.x += (pointer.x - smooth.x) * lerp;
      smooth.y += (pointer.y - smooth.y) * lerp;
      el!.style.setProperty("--x", `${smooth.x - rect.left}px`);
      el!.style.setProperty("--y", `${smooth.y - rect.top}px`);
      frame = requestAnimationFrame(loop);
    }

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    frame = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <div
        className="hero-base-img hero-image-animate"
        style={{ backgroundImage: `url(${baseSrc})` }}
        aria-hidden="true"
      />
      <div ref={revealRef} className="hero-reveal-img" style={{ backgroundImage: `url(${revealSrc})` }} aria-hidden="true" />
    </>
  );
}
