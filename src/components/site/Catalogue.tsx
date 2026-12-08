import { useState } from "react";
import { Search, X } from "lucide-react";

import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { BUSINESS } from "@/data/business";
import { CATEGORIES, PRODUCTS, filterProducts, type Category } from "@/data/products";
import { ProductCard } from "./ProductCard";
import { SectionHeading } from "./SectionHeading";

type CategoryFilter = Category | "All Products";
const FILTERS: CategoryFilter[] = ["All Products", ...CATEGORIES];

interface CatalogueProps {
  /** Current category and search text (kept in the page address). */
  category: string | undefined;
  search: string | undefined;
  onChange: (next: { category?: string; q?: string }) => void;
}

export function Catalogue({ category, search, onChange }: CatalogueProps) {
  const activeCategory: CategoryFilter =
    CATEGORIES.find((name) => name === category) ?? "All Products";
  // The box keeps its own text so typing stays smooth while the address updates.
  const [searchText, setSearchText] = useState(search ?? "");

  const visibleProducts = filterProducts(PRODUCTS, activeCategory, searchText);

  function update(nextCategory: CategoryFilter, nextSearch: string) {
    setSearchText(nextSearch);
    onChange({
      ...(nextCategory === "All Products" ? {} : { category: nextCategory }),
      ...(nextSearch.trim() === "" ? {} : { q: nextSearch }),
    });
  }

  return (
    <section
      id="catalogue"
      className="border-y border-border bg-secondary/50 px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
    >
      <SectionHeading
        eyebrow="2025–26 Catalogue"
        title="Product Catalogue"
        description="A selection from our current catalogue. Note the model number and call us for availability and wholesale price."
      />

      <div className="mx-auto mt-12 max-w-7xl">
        <div className="relative mx-auto max-w-md">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            value={searchText}
            onChange={(event) => update(activeCategory, event.target.value)}
            placeholder="Search by model number, e.g. CP1817"
            aria-label="Search by model number"
            className="h-12 rounded-full border-input bg-card pl-10 pr-10 text-base"
          />
          {searchText ? (
            <button
              type="button"
              onClick={() => update(activeCategory, "")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 flex size-7 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground hover:bg-secondary"
            >
              <X className="size-4" />
            </button>
          ) : null}
        </div>

        <div
          role="group"
          aria-label="Filter by category"
          className="mt-6 flex flex-wrap justify-center gap-2"
        >
          {FILTERS.map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={name === activeCategory}
              onClick={() => update(name, searchText)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                name === activeCategory
                  ? "border-primary bg-primary text-gold-light"
                  : "border-input bg-card text-foreground hover:border-gold hover:text-gold-deep",
              )}
            >
              {name}
            </button>
          ))}
        </div>

        <p className="mt-6 text-center text-sm text-muted-foreground" aria-live="polite">
          Showing {visibleProducts.length} of {PRODUCTS.length} products
        </p>

        {visibleProducts.length > 0 ? (
          <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 xl:grid-cols-4">
            {visibleProducts.map((product) => (
              <ProductCard key={product.model} product={product} />
            ))}
          </div>
        ) : (
          <div className="mx-auto mt-8 max-w-lg rounded-lg border border-dashed border-input bg-card p-10 text-center">
            <h3 className="text-2xl font-semibold">No matching model here</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              This page shows a selection of our range. Call {BUSINESS.phoneDisplay} to ask about
              any other model.
            </p>
            <button
              type="button"
              onClick={() => update("All Products", "")}
              className="mt-5 text-sm font-semibold text-gold-deep underline underline-offset-4"
            >
              Show all products
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
