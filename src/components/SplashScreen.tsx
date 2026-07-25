const BLOCK_COUNT = 5;

/**
 * Full-viewport intro wipe: two rows of five accent blocks slide off
 * (up / down) to reveal the page beneath. Pure CSS-driven (see .splash*
 * rules in styles/landing.css) — pointer-events are off from the very
 * first frame, so it never blocks interaction even mid-animation, and it
 * never re-triggers since the component only ever mounts once per load.
 */
export function SplashScreen() {
  return (
    <div className="splash" aria-hidden="true">
      <div className="splash-row splash-row-top">
        {Array.from({ length: BLOCK_COUNT }, (_, i) => (
          <div key={i} className="splash-box" />
        ))}
      </div>
      <div className="splash-row splash-row-bottom">
        {Array.from({ length: BLOCK_COUNT }, (_, i) => (
          <div key={i} className="splash-box" />
        ))}
      </div>
    </div>
  );
}
