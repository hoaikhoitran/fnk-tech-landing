import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Github, Instagram, Mail, MessageCircle, MessageSquare, Phone, X } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { contact } from "@/data/site";

interface BubbleLink {
  label: string;
  /** Short value shown in the tooltip (and announced via aria-label). */
  value: string;
  href: string;
  icon: LucideIcon;
  external?: boolean;
}

// Links are derived from the editable `contact` config in data/site.ts.
const links: BubbleLink[] = [
  { label: "Email", value: contact.email, href: `mailto:${contact.email}`, icon: Mail },
  { label: "Điện thoại", value: contact.phoneDisplay, href: `tel:${contact.phone}`, icon: Phone },
  { label: "Zalo", value: contact.phoneDisplay, href: contact.zalo, icon: MessageSquare, external: true },
  { label: "Instagram", value: "@fnk.tech", href: contact.instagram, icon: Instagram, external: true },
  { label: "GitHub", value: "hoaikhoitran", href: contact.github, icon: Github, external: true },
];

export function ContactBubble() {
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);

  // Close on outside click and on Escape for accessibility.
  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    // Mobile: stack vertically above the toggle. Desktop (sm+): expand to the left.
    <div
      ref={containerRef}
      className="fixed bottom-5 right-5 z-50 flex flex-col-reverse items-end gap-3 sm:bottom-7 sm:right-7 sm:flex-row-reverse sm:items-center"
    >
      {/* Toggle */}
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? "Đóng liên hệ nhanh" : "Mở liên hệ nhanh"}
        aria-expanded={open}
        className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-ink text-paper shadow-xl shadow-ink/20 transition-colors hover:bg-ink-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink/40 focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
      >
        <AnimatePresence mode="wait" initial={false}>
          {open ? (
            <motion.span
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X className="h-6 w-6" />
            </motion.span>
          ) : (
            <motion.span
              key="open"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <MessageCircle className="h-6 w-6" />
            </motion.span>
          )}
        </AnimatePresence>
      </button>

      {/* Channels */}
      <AnimatePresence>
        {open && (
          <motion.ul
            initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col-reverse items-center gap-2.5 sm:flex-row-reverse"
          >
            {links.map((link, index) => {
              const Icon = link.icon;
              return (
                <motion.li
                  key={link.label}
                  initial={reduced ? false : { opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    delay: reduced ? 0 : 0.035 * index,
                    duration: 0.24,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group relative"
                >
                  <a
                    href={link.href}
                    aria-label={`${link.label}: ${link.value}`}
                    {...(link.external
                      ? { target: "_blank", rel: "noreferrer noopener" }
                      : {})}
                    className="flex h-12 w-12 items-center justify-center rounded-full border border-ink/10 bg-paper/95 text-ink shadow-lg shadow-ink/5 backdrop-blur-sm transition-colors hover:bg-ink hover:text-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink/40 focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
                  >
                    <Icon className="h-5 w-5" />
                  </a>

                  {/* Tooltip — left of the icon on mobile, above on desktop */}
                  <span
                    className="pointer-events-none absolute right-full top-1/2 mr-3 -translate-y-1/2 whitespace-nowrap rounded-lg border border-ink/10 bg-paper px-3 py-1.5 text-xs font-medium tracking-tight text-ink opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100 sm:right-auto sm:bottom-full sm:left-1/2 sm:top-auto sm:mb-3 sm:mr-0 sm:-translate-x-1/2 sm:translate-y-0"
                  >
                    <span className="text-ink/45">{link.label}</span>{" "}
                    <span className="text-ink">{link.value}</span>
                  </span>
                </motion.li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
