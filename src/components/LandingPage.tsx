import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Hero } from "@/components/Hero";
import { MenuButton } from "@/components/MenuButton";
import { MenuPanel } from "@/components/MenuPanel";
import { SiteLogo } from "@/components/SiteLogo";
import { SplashScreen } from "@/components/SplashScreen";

/**
 * Composes the whole one-screen landing page and owns the single piece of
 * shared state: whether the floating menu is open. Handles the menu's
 * keyboard behavior (Escape closes it and returns focus to the toggle)
 * that the CSS/markup alone can't provide.
 */
export function LandingPage() {
  const [isMenuOpen, setMenuOpen] = useState(false);
  const menuId = useId();
  const burgerRef = useRef<HTMLButtonElement>(null);

  const handleToggle = useCallback(() => {
    setMenuOpen((open) => !open);
  }, []);

  const handleNavigate = useCallback(() => {
    setMenuOpen(false);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        burgerRef.current?.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen]);

  return (
    <>
      <SplashScreen />
      <SiteLogo />
      <MenuButton ref={burgerRef} isOpen={isMenuOpen} onToggle={handleToggle} menuId={menuId} />
      <MenuPanel id={menuId} isOpen={isMenuOpen} onNavigate={handleNavigate} />
      <Hero />
    </>
  );
}
