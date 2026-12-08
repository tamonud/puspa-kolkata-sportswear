import { Button } from "@/components/ui/button";
import { PRODUCTS, type Product } from "@/data/products";

// Three real catalogue trophies shown in the hero "showcase" arches.
const HERO_MODELS = ["CP2032 WB", "CP1971 GR", "CP2024 GR"];
const heroProducts = HERO_MODELS.map((model) => PRODUCTS.find((p) => p.model === model)).filter(
  (p): p is Product => p !== undefined,
);

export function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden bg-gradient-navy">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 md:py-20 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:px-8 lg:py-28">
        <div className="animate-rise text-center lg:text-left">
          <p className="text-xs font-semibold uppercase tracking-[0.34em] text-gold">
            Trophy Dealerships &amp; Wholesale · Kolkata
          </p>
          <h1 className="mt-5 text-5xl font-semibold leading-[1.05] text-primary-foreground text-balance sm:text-6xl xl:text-7xl">
            Make Every Achievement <span className="text-gradient-gold">Memorable.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-primary-foreground/80 lg:mx-0">
            Your Destination for Trophies, Cups, Medals &amp; Sports Awards.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
            <Button asChild variant="gold" size="xl">
              <a href="#catalogue">Explore Collection</a>
            </Button>
            <Button asChild variant="outlineGold" size="xl">
              <a href="#wholesale">Wholesale Enquiry</a>
            </Button>
          </div>
        </div>

        {/* Showcase: genuine catalogue photographs, not stock images */}
        <div
          className="animate-rise mx-auto grid w-full max-w-xl grid-cols-3 items-end gap-3 sm:gap-5"
          style={{ animationDelay: "150ms" }}
        >
          {heroProducts.map((product, index) => (
            <figure
              key={product.model}
              className={`rounded-t-full border border-gold/60 bg-card p-1.5 shadow-showcase ${
                index === 1 ? "" : "mt-10 sm:mt-14"
              }`}
            >
              <div className="rounded-t-full bg-linear-to-b from-card to-secondary px-2 pb-3 pt-8 sm:px-4 sm:pt-12">
                <img
                  src={product.image}
                  alt={`${product.model} jumbo cup trophy`}
                  width={product.width}
                  height={product.height}
                  fetchPriority={index === 1 ? "high" : "auto"}
                  className="mx-auto h-44 w-auto object-contain mix-blend-multiply sm:h-64 lg:h-72"
                />
              </div>
              <figcaption className="py-2 text-center text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-gold-deep sm:text-xs">
                {product.model}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
      <div className="h-1 bg-gradient-gold" />
    </section>
  );
}
