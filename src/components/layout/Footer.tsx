import { Github, Instagram, Mail } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { MuseumMark } from "@/components/brand/MuseumMark";
import { brand, contact, footer, navItems, site } from "@/data/site";

const currentYear = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="border-t border-paper/10 bg-ink-deep text-paper">
      <Container className="grid gap-12 py-16 lg:grid-cols-[1.4fr_1fr_1fr] lg:gap-8 lg:py-20">
        {/* Brand */}
        <div className="flex flex-col gap-5">
          <a href="#tham-quan" className="flex items-center gap-2.5" aria-label={site.name}>
            <MuseumMark className="h-7 w-7 text-paper" />
            <span className="font-mono text-[0.7rem] uppercase tracking-[0.22em]">
              {site.name}
            </span>
          </a>
          <p className="max-w-sm text-sm leading-relaxed text-paper/55">
            {footer.description}
          </p>
          <div className="flex items-center gap-3 pt-1">
            <a
              href={contact.github}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="GitHub"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-paper/15 text-paper/70 transition-colors hover:border-paper/40 hover:text-paper"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${contact.email}`}
              aria-label="Email"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-paper/15 text-paper/70 transition-colors hover:border-paper/40 hover:text-paper"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={contact.instagram}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="Instagram"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-paper/15 text-paper/70 transition-colors hover:border-paper/40 hover:text-paper"
            >
              <Instagram className="h-4 w-4" />
            </a>
          </div>
          <p className="pt-1 text-xs text-paper/40">
            Thiết kế &amp; phát triển bởi{" "}
            <a
              href={brand.instagram}
              target="_blank"
              rel="noreferrer noopener"
              className="font-medium text-paper/70 transition-colors hover:text-paper"
            >
              {brand.name}
            </a>{" "}
            · {brand.tagline}
          </p>
        </div>

        {/* Link columns from data */}
        {footer.columns.map((column) => (
          <nav key={column.title} className="flex flex-col gap-4">
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-paper/45">
              {column.title}
            </h3>
            <ul className="flex flex-col gap-3">
              {column.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-paper/65 transition-colors hover:text-paper"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </Container>

      <div className="border-t border-paper/10">
        <Container className="flex flex-col items-center justify-between gap-4 py-6 sm:flex-row">
          <p className="font-mono text-[0.7rem] uppercase tracking-wider text-paper/40">
            © {currentYear} {site.name}. Bảo lưu mọi quyền.
          </p>
          <nav className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-xs text-paper/45 transition-colors hover:text-paper/80"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </Container>
      </div>
    </footer>
  );
}
