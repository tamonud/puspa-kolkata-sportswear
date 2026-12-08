import { MessageCircle, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { BUSINESS, whatsappLink } from "@/data/business";
import type { Product } from "@/data/products";

// One catalogue product: photo, exact model number, category, a call button and a WhatsApp button.
export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-showcase">
      <div className="relative aspect-[4/5] bg-linear-to-b from-card to-secondary/70">
        <img
          src={product.image}
          alt={`${product.model} – ${product.category}`}
          width={product.width}
          height={product.height}
          loading="lazy"
          className="absolute inset-4 size-[calc(100%-2rem)] object-contain object-bottom mix-blend-multiply sm:inset-5 sm:size-[calc(100%-2.5rem)] transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col border-t border-border p-4 text-center">
        <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-gold-deep">
          {product.category}
        </p>
        <h3 className="mt-1 font-sans text-lg font-semibold tracking-wide">{product.model}</h3>
        <p className="mt-1 text-xs text-muted-foreground">Contact for Wholesale Price</p>
        <Button asChild className="mt-4 w-full">
          <a href={BUSINESS.phoneHref} aria-label={`Call to enquire about ${product.model}`}>
            <Phone />
            Call to Enquire
          </a>
        </Button>
        <Button asChild variant="outline" className="mt-2 w-full">
          <a
            href={whatsappLink(
              `Hello PUSPA SPORTS, I would like to enquire about model ${product.model}.`,
            )}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`WhatsApp to enquire about ${product.model}`}
          >
            <MessageCircle />
            WhatsApp
          </a>
        </Button>
      </div>
    </article>
  );
}
