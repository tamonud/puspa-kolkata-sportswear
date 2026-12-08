import { BUSINESS } from "@/data/business";
import { BrandMark } from "./BrandMark";

export function SiteFooter() {
  return (
    <footer className="bg-navy-deep px-4 py-10 text-center text-primary-foreground/70 sm:px-6">
      <BrandMark className="mx-auto size-10 rounded-lg ring-1 ring-gold/50" />
      <p className="mt-4 font-display text-2xl font-semibold tracking-wide text-primary-foreground">
        {BUSINESS.name}
      </p>
      <p className="mt-1 text-sm">
        {BUSINESS.category} · {BUSINESS.location}
      </p>
      <p className="mt-1 text-sm">
        <a href={BUSINESS.phoneHref} className="text-gold hover:underline">
          {BUSINESS.phoneDisplay}
        </a>
      </p>
      <p className="mt-6 text-xs text-primary-foreground/50">
        Product photographs are from the PUSPA SPORTS 2025–26 catalogue.
      </p>
    </footer>
  );
}
