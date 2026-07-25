import type { Ref } from "react";
import { cn } from "@/lib/utils";

interface MenuButtonProps {
  isOpen: boolean;
  onToggle: () => void;
  menuId: string;
  ref?: Ref<HTMLButtonElement>;
}

/**
 * Fixed top-right circular hamburger; its two bars morph into an X while
 * the menu is open. React 19 allows `ref` as a plain prop here so the
 * parent can return keyboard focus to this button after Escape closes
 * the panel.
 */
export function MenuButton({ isOpen, onToggle, menuId, ref }: MenuButtonProps) {
  return (
    <div className="burger-wrapper">
      <div className="inner">
        <button
          ref={ref}
          type="button"
          className={cn("burger-btn", isOpen && "open")}
          onClick={onToggle}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls={menuId}
        >
          <span className="bar" />
          <span className="bar" />
        </button>
      </div>
    </div>
  );
}
