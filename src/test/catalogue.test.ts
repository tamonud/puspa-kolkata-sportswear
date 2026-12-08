import { describe, expect, it } from "vitest";
import { CATEGORIES, PRODUCTS, filterProducts } from "@/data/products";

describe("catalogue", () => {
  it("lists all 42 selected models, each exactly once", () => {
    expect(PRODUCTS).toHaveLength(42);
    expect(new Set(PRODUCTS.map((p) => p.model)).size).toBe(42);
  });

  it("filters by category", () => {
    const counts = CATEGORIES.map((c) => filterProducts(PRODUCTS, c, "").length);
    expect(counts).toEqual([4, 6, 12, 6, 4, 10]);
    expect(filterProducts(PRODUCTS, "All Products", "")).toHaveLength(42);
  });

  it("searches by model number, ignoring case and spaces", () => {
    expect(filterProducts(PRODUCTS, "All Products", "cm3138").map((p) => p.model)).toEqual([
      "CM3138 G",
      "CM3138 S",
    ]);
    expect(filterProducts(PRODUCTS, "All Products", "fm 2085 cric")).toHaveLength(1);
    expect(filterProducts(PRODUCTS, "Jumbo Cups", "cm3138")).toHaveLength(0);
  });
});
