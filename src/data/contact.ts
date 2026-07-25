/**
 * ──────────────────────────────────────────────────────────────────────────
 *  Personal contact configuration
 * ──────────────────────────────────────────────────────────────────────────
 *  Single source of truth for contact details used across the logo link,
 *  menu panel and CTA buttons. Update values here only.
 */
export const contactInfo = {
  email: "khoiblack1110@gmail.com",
  github: "https://github.com/hoaikhoitran",
  phoneDisplay: "+84 385618524",
  phoneHref: "tel:+84385618524",
  location: "Ho Chi Minh, Vietnam",
} as const;

export const mailtoHref = `mailto:${contactInfo.email}`;

export interface MenuNavItem {
  label: string;
  href: string;
  external?: boolean;
}

/** Large navigation links shown inside the floating menu panel. */
export const menuNavItems: MenuNavItem[] = [
  { label: "Home", href: "/" },
  { label: "GitHub", href: contactInfo.github, external: true },
  { label: "Email", href: mailtoHref },
  { label: "Phone", href: contactInfo.phoneHref },
];

/** Small underlined link row beneath the contact block in the menu panel. */
export const menuQuickLinks: MenuNavItem[] = [
  { label: "GitHub", href: contactInfo.github, external: true },
  { label: "Email", href: mailtoHref },
  { label: "Call", href: contactInfo.phoneHref },
];
