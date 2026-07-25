const HERO_VIDEO_SRC = "/assets/videos/foldcraft-hero.mp4";

/**
 * The entire page: a looping fullscreen background video with a single
 * content group (heading + email contact line) held left-of-centre and
 * nudged slightly above the vertical middle for optical balance.
 *
 * Stateless and interaction-free apart from the native mailto: link.
 */
export function HeroSection() {
  return (
    <main className="relative h-screen w-full overflow-hidden bg-black font-geist">
      <video
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
        className="absolute h-full w-full object-cover object-[70%_center]"
      >
        <source src={HERO_VIDEO_SRC} type="video/mp4" />
      </video>

      <div className="relative z-10 flex h-full w-full items-center">
        <div className="w-full -translate-y-6 px-6 sm:px-10 md:-translate-y-8 md:px-16 lg:px-24 xl:px-32">
          <h1 className="max-w-5xl animate-[fadeSlideUp_0.8s_ease_0.2s_both] text-5xl font-medium leading-[0.98] tracking-[-0.04em] text-white sm:text-6xl md:text-7xl lg:text-8xl xl:text-[7.5rem]">
            Build your website
            <br />
            with us.
          </h1>

          <p className="mt-6 animate-[fadeSlideUp_0.8s_ease_0.5s_both] text-xs font-normal tracking-wide text-white/55 sm:mt-8 sm:text-sm">
            Contact by email:{" "}
            <a
              href="mailto:khoiblack1110@gmail.com"
              className="text-white/80 transition-colors duration-300 hover:text-white"
            >
              khoiblack1110@gmail.com
            </a>
          </p>
        </div>
      </div>
    </main>
  );
}
