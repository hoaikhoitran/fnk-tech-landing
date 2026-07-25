import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type PillCTAVariant = "hero" | "menu";

interface PillCTAProps {
  href: string;
  children: ReactNode;
  variant?: PillCTAVariant;
  className?: string;
  onClick?: () => void;
}

const VARIANT = {
  hero: {
    btn: "cta-btn",
    bg: "cta-btn-bg",
    text: "cta-btn-text",
    circle: "cta-btn-circle",
    icon: 18,
  },
  menu: {
    btn: "menu-cta-btn",
    bg: "menu-cta-bg",
    text: "menu-cta-text",
    circle: "menu-cta-circle",
    icon: 14,
  },
} as const;

/**
 * Pill-shaped call-to-action: a white backing sweeps to fill the pill on
 * hover and the accent circle nudges left. Renders an <a> — every CTA on
 * this page navigates to a mailto: link rather than running app logic.
 */
export function PillCTA({ href, children, variant = "hero", className, onClick }: PillCTAProps) {
  const v = VARIANT[variant];
  return (
    <a href={href} className={cn(v.btn, className)} onClick={onClick}>
      <span className={v.bg} aria-hidden="true" />
      <span className={v.text}>{children}</span>
      <span className={v.circle} aria-hidden="true">
        <svg width={v.icon} height={v.icon} viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M5 13L13 5M13 5H6M13 5V12"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </a>
  );
}
