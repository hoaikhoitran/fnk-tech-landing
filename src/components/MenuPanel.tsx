import { PillCTA } from "@/components/PillCTA";
import { contactInfo, mailtoHref, menuNavItems, menuQuickLinks } from "@/data/contact";
import { cn } from "@/lib/utils";

interface MenuPanelProps {
  id: string;
  isOpen: boolean;
  onNavigate: () => void;
}

/**
 * Floating panel that slides down from behind the hamburger. Structure
 * and class names mirror the reference exactly; `inert` disables focus
 * and interaction while closed (the reference relies on top:-600px +
 * pointer-events:none alone, which still lets Tab reach the hidden
 * links — `inert` closes that gap without touching the visual CSS).
 */
export function MenuPanel({ id, isOpen, onNavigate }: MenuPanelProps) {
  return (
    <div
      id={id}
      className={cn("menu-panel", isOpen && "open")}
      role="region"
      aria-label="Site menu"
      inert={!isOpen}
    >
      <nav>
        {menuNavItems.map((item) => (
          <a
            key={item.label}
            href={item.href}
            onClick={onNavigate}
            {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            {item.label}
          </a>
        ))}
      </nav>

      <div className="menu-contact">
        <a href={mailtoHref} className="menu-email" onClick={onNavigate}>
          {contactInfo.email}
        </a>
        <p className="menu-location">{contactInfo.location}</p>
        <a href={contactInfo.phoneHref} className="menu-email" onClick={onNavigate}>
          {contactInfo.phoneDisplay}
        </a>

        <div className="menu-socials">
          {menuQuickLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={onNavigate}
              {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>

      <div style={{ marginTop: 32 }}>
        <PillCTA href={mailtoHref} variant="menu" onClick={onNavigate}>
          Contact me
        </PillCTA>
      </div>
    </div>
  );
}
