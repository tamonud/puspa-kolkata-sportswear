import { useState } from "react";

import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { PRODUCTS, type Product } from "@/data/products";
import { SectionHeading } from "./SectionHeading";

// Models shown in the gallery and how much room each tile takes in the grid.
const GALLERY: { model: string; shape: "tall" | "wide" | "square" }[] = [
  { model: "CP1971 GR", shape: "tall" },
  { model: "PR1070 GR/GB", shape: "square" },
  { model: "FP1052 GR/GB", shape: "square" },
  { model: "CP2000 GW", shape: "tall" },
  { model: "CM3138 S", shape: "square" },
  { model: "SP1447", shape: "square" },
  { model: "Olympic Medal", shape: "wide" },
  { model: "CP2033 WB", shape: "tall" },
  { model: "CP1816 GR/GB", shape: "square" },
  { model: "FM2099", shape: "square" },
  { model: "CM3136 G", shape: "square" },
  { model: "FM2085 FB", shape: "square" },
];

const galleryItems = GALLERY.flatMap(({ model, shape }) => {
  const product = PRODUCTS.find((p) => p.model === model);
  return product ? [{ product, shape }] : [];
});

export function Gallery() {
  const [selected, setSelected] = useState<Product | null>(null);

  return (
    <section id="gallery" className="px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <SectionHeading
        eyebrow="Gallery"
        title="From Our Catalogue"
        description="Genuine product photographs from the PUSPA SPORTS 2025–26 catalogue. Tap a photo to enlarge it."
      />

      <div className="mx-auto mt-12 grid max-w-6xl grid-flow-dense auto-rows-[11rem] grid-cols-2 gap-3 sm:auto-rows-[13rem] sm:gap-4 md:grid-cols-4">
        {galleryItems.map(({ product, shape }) => (
          <button
            key={product.model}
            type="button"
            onClick={() => setSelected(product)}
            aria-label={`Enlarge photo of ${product.model}`}
            className={cn(
              "group relative overflow-hidden rounded-lg border border-border bg-card transition-all hover:border-gold hover:shadow-showcase",
              shape === "tall" && "row-span-2",
              shape === "wide" && "col-span-2",
            )}
          >
            <img
              src={product.image}
              alt={`${product.model} – ${product.category}`}
              width={product.width}
              height={product.height}
              loading="lazy"
              className="absolute inset-4 size-[calc(100%-2rem)] object-contain transition-transform duration-500 group-hover:scale-105"
            />
            <span className="absolute inset-x-0 bottom-0 bg-primary/90 py-1.5 text-center text-xs font-medium tracking-[0.18em] text-gold-light opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
              {product.model}
            </span>
          </button>
        ))}
      </div>

      <Dialog open={selected !== null} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="max-w-md bg-card">
          {selected ? (
            <>
              <DialogTitle className="font-sans text-2xl tracking-wide">{selected.model}</DialogTitle>
              <DialogDescription>
                {selected.category} · Contact for Wholesale Price
              </DialogDescription>
              <img
                src={selected.image}
                alt={`${selected.model} – ${selected.category}`}
                width={selected.width}
                height={selected.height}
                className="mx-auto max-h-[60vh] w-auto object-contain"
              />
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </section>
  );
}
