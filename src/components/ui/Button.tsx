import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "solid" | "outline" | "light" | "outlineLight";

interface ButtonProps {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
  /** Open in a new tab with safe rel attributes. */
  external?: boolean;
  ariaLabel?: string;
}

const variantStyles: Record<ButtonVariant, string> = {
  // On light sections
  solid: "bg-ink text-paper hover:bg-ink-soft",
  outline: "border border-ink/15 text-ink hover:border-ink/40 hover:bg-ink/[0.04]",
  // On dark sections
  light: "bg-paper text-ink hover:bg-white",
  outlineLight:
    "border border-paper/25 text-paper hover:border-paper/60 hover:bg-paper/[0.06]",
};

/**
 * Pill-style link/CTA. Renders an anchor so it works for both in-page
 * navigation (#hash) and external links.
 */
export function Button({
  href,
  children,
  variant = "solid",
  className,
  external = false,
  ariaLabel,
}: ButtonProps) {
  return (
    <a
      href={href}
      aria-label={ariaLabel}
      {...(external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
      className={cn(
        "group inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium tracking-tight transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink/40 focus-visible:ring-offset-2 focus-visible:ring-offset-paper",
        variantStyles[variant],
        className,
      )}
    >
      {children}
    </a>
  );
}
