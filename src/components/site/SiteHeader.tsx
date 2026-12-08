import { useState } from "react";
import { Menu, MessageCircle, Phone, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { BUSINESS, whatsappLink } from "@/data/business";
import { BrandMark } from "./BrandMark";

const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#catalogue", label: "Catalogue" },
  { href: "#wholesale", label: "Wholesale" },
  { href: "#gallery", label: "Gallery" },
  { href: "#contact", label: "Contact" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-gold/25 bg-navy-deep/95 text-primary-foreground backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a href="#home" className="flex min-w-0 items-center gap-3">
          <BrandMark className="size-9 shrink-0 rounded-lg ring-1 ring-gold/50" />
          <span className="min-w-0 leading-none">
            <span className="block truncate font-display text-xl font-semibold tracking-wide">
              PUSPA SPORTS
            </span>
            <span className="block text-[0.6rem] font-medium uppercase tracking-[0.42em] text-gold">
              Kolkata
            </span>
          </span>
        </a>

        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm uppercase tracking-[0.16em] text-primary-foreground/80 transition-colors hover:text-gold"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Button asChild variant="gold" className="hidden sm:inline-flex">
            <a href={BUSINESS.phoneHref}>
              <Phone />
              Call Now
            </a>
          </Button>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-md border border-gold/40 text-gold lg:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="border-t border-gold/20 bg-navy-deep px-4 pb-5 pt-2 lg:hidden"
        >
          <ul className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(event) => {
                    // Close the menu first, then scroll once the page has settled.
                    event.preventDefault();
                    setMenuOpen(false);
                    window.setTimeout(() => {
                      window.location.hash = link.href;
                      document.querySelector(link.href)?.scrollIntoView();
                    }, 50);
                  }}
                  className="block border-b border-primary-foreground/10 py-3 text-sm uppercase tracking-[0.18em] text-primary-foreground/85"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <Button asChild variant="gold" size="xl" className="mt-4 w-full">
            <a href={BUSINESS.phoneHref}>
              <Phone />
              Call {BUSINESS.phoneDisplay}
            </a>
          </Button>
          <Button asChild variant="outlineGold" size="xl" className="mt-3 w-full">
            <a
              href={whatsappLink(
                "Hello PUSPA SPORTS, I would like to enquire about your trophies.",
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle />
              WhatsApp
            </a>
          </Button>
        </nav>
      ) : null}
    </header>
  );
}
