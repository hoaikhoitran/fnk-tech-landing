import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface CardProps {
  children: ReactNode;
  className?: string;
  /** `onLight` for light sections, `onDark` for dark sections. */
  tone?: "onLight" | "onDark";
}

/** Surface card with tone-aware border/background for both light & dark sections. */
export function Card({ children, className, tone = "onLight" }: CardProps) {
  const onDark = tone === "onDark";
  return (
    <div
      className={cn(
        "rounded-2xl border p-6 transition-all duration-300",
        onDark
          ? "border-paper/12 bg-paper/[0.03]"
          : "border-ink/10 bg-white",
        className,
      )}
    >
      {children}
    </div>
  );
}
