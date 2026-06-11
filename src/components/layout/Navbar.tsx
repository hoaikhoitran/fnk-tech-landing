import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { MuseumMark } from "@/components/brand/MuseumMark";
import { navItems, site } from "@/data/site";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // The bar sits over the dark hero until the user scrolls; swap to ink-on-paper.
  const onPaper = scrolled;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-500",
        onPaper
          ? "border-ink/10 bg-paper/80 backdrop-blur-md"
          : "border-transparent bg-transparent",
      )}
    >
      <Container className="flex h-16 items-center justify-between lg:h-20">
        <a
          href="#tham-quan"
          className="flex items-center gap-2.5"
          aria-label={`${site.name} — về đầu trang`}
        >
          <MuseumMark
            className={cn(
              "h-7 w-7 transition-colors duration-500",
              onPaper ? "text-ink" : "text-paper",
            )}
          />
          <span
            className={cn(
              "font-mono text-[0.7rem] uppercase leading-tight tracking-[0.22em] transition-colors duration-500",
              onPaper ? "text-ink" : "text-paper",
            )}
          >
            {site.name}
          </span>
        </a>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-9 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={cn(
                "text-sm tracking-tight transition-colors duration-300",
                onPaper
                  ? "text-ink/65 hover:text-ink"
                  : "text-paper/75 hover:text-paper",
              )}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Đóng menu" : "Mở menu"}
          aria-expanded={open}
          className={cn(
            "inline-flex h-10 w-10 items-center justify-center rounded-full transition-colors md:hidden",
            onPaper ? "text-ink hover:bg-ink/5" : "text-paper hover:bg-paper/10",
          )}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </Container>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-ink/10 bg-paper md:hidden"
          >
            <Container className="flex flex-col py-2">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-ink/5 py-3.5 text-sm text-ink/75 transition-colors last:border-b-0 hover:text-ink"
                >
                  {item.label}
                </a>
              ))}
            </Container>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
