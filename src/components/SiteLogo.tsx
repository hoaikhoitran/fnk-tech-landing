const LOGO_SRC = "/assets/brand/hk-logo.svg";

/**
 * Fixed top-left monogram. mix-blend-mode: difference (on the wrapper,
 * via .logo-wrapper) keeps it legible over both the light page background
 * and the dark reveal layer.
 */
export function SiteLogo() {
  return (
    <div className="logo-wrapper">
      <div className="inner">
        <a href="/" aria-label="Home">
          <img src={LOGO_SRC} width={32} height={32} alt="" />
        </a>
      </div>
    </div>
  );
}
