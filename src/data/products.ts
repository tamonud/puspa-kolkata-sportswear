// Product list for the PUSPA SPORTS KOLKATA 2025-26 catalogue selection.
// Every photo is cropped from the supplied catalogue PDF (cataloguePage = source page).
// Prices are deliberately not stored here: the site never publishes prices.
import img0 from "@/assets/products/pr1072-gr-gb.webp.asset.json";
import img1 from "@/assets/products/pw1072-gr-gb.webp.asset.json";
import img2 from "@/assets/products/pr1070-gr-gb.webp.asset.json";
import img3 from "@/assets/products/pw1070-gr-gb.webp.asset.json";
import img4 from "@/assets/products/fp1072.webp.asset.json";
import img5 from "@/assets/products/fp1075.webp.asset.json";
import img6 from "@/assets/products/fp1074.webp.asset.json";
import img7 from "@/assets/products/fp1052-gr-gb.webp.asset.json";
import img8 from "@/assets/products/sp1441.webp.asset.json";
import img9 from "@/assets/products/sp1447.webp.asset.json";
import img10 from "@/assets/products/cp2311-gr.webp.asset.json";
import img11 from "@/assets/products/cp1928-gb.webp.asset.json";
import img12 from "@/assets/products/cp1929-gr.webp.asset.json";
import img13 from "@/assets/products/cp1515.webp.asset.json";
import img14 from "@/assets/products/cp1883-gb.webp.asset.json";
import img15 from "@/assets/products/cp1816-gr-gb.webp.asset.json";
import img16 from "@/assets/products/cp1817-gb.webp.asset.json";
import img17 from "@/assets/products/cp1911-gr.webp.asset.json";
import img18 from "@/assets/products/cp1821-gr.webp.asset.json";
import img19 from "@/assets/products/cp1822-gr.webp.asset.json";
import img20 from "@/assets/products/cp1892.webp.asset.json";
import img21 from "@/assets/products/cp1881-gb.webp.asset.json";
import img22 from "@/assets/products/cp2032-wb.webp.asset.json";
import img23 from "@/assets/products/cp2033-wb.webp.asset.json";
import img24 from "@/assets/products/cp1971-gr.webp.asset.json";
import img25 from "@/assets/products/cp1994-wb.webp.asset.json";
import img26 from "@/assets/products/cp2024-gr.webp.asset.json";
import img27 from "@/assets/products/cp2000-gw.webp.asset.json";
import img28 from "@/assets/products/cm3138-g.webp.asset.json";
import img29 from "@/assets/products/cm3138-s.webp.asset.json";
import img30 from "@/assets/products/cm3136-g.webp.asset.json";
import img31 from "@/assets/products/cm3147-g.webp.asset.json";
import img32 from "@/assets/products/fm2052.webp.asset.json";
import img33 from "@/assets/products/fm2047.webp.asset.json";
import img34 from "@/assets/products/fm2066.webp.asset.json";
import img35 from "@/assets/products/fm2099.webp.asset.json";
import img36 from "@/assets/products/fm2085-cric.webp.asset.json";
import img37 from "@/assets/products/fm2085-fb.webp.asset.json";
import img38 from "@/assets/products/m7002.webp.asset.json";
import img39 from "@/assets/products/m7004.webp.asset.json";
import img40 from "@/assets/products/m7007.webp.asset.json";
import img41 from "@/assets/products/olympic-medal.webp.asset.json";

export const CATEGORIES = [
  "Pillar Trophies",
  "Flags & Figurines",
  "Small & Medium Cups",
  "Jumbo Cups",
  "Metal Cups",
  "Metal Awards and Medals",
] as const;

export type Category = (typeof CATEGORIES)[number];

export interface Product {
  /** Exact model number as printed in the catalogue. */
  model: string;
  category: Category;
  image: string;
  width: number;
  height: number;
  cataloguePage: number;
}

export const PRODUCTS: Product[] = [
  {
    model: "PR1072 GR/GB",
    category: "Pillar Trophies",
    image: img0.url,
    width: 400,
    height: 658,
    cataloguePage: 1,
  },
  {
    model: "PW1072 GR/GB",
    category: "Pillar Trophies",
    image: img1.url,
    width: 366,
    height: 652,
    cataloguePage: 1,
  },
  {
    model: "PR1070 GR/GB",
    category: "Pillar Trophies",
    image: img2.url,
    width: 326,
    height: 658,
    cataloguePage: 1,
  },
  {
    model: "PW1070 GR/GB",
    category: "Pillar Trophies",
    image: img3.url,
    width: 306,
    height: 652,
    cataloguePage: 1,
  },
  {
    model: "FP1072",
    category: "Flags & Figurines",
    image: img4.url,
    width: 278,
    height: 638,
    cataloguePage: 3,
  },
  {
    model: "FP1075",
    category: "Flags & Figurines",
    image: img5.url,
    width: 244,
    height: 636,
    cataloguePage: 3,
  },
  {
    model: "FP1074",
    category: "Flags & Figurines",
    image: img6.url,
    width: 284,
    height: 650,
    cataloguePage: 3,
  },
  {
    model: "FP1052 GR/GB",
    category: "Flags & Figurines",
    image: img7.url,
    width: 522,
    height: 658,
    cataloguePage: 3,
  },
  {
    model: "SP1441",
    category: "Flags & Figurines",
    image: img8.url,
    width: 360,
    height: 640,
    cataloguePage: 4,
  },
  {
    model: "SP1447",
    category: "Flags & Figurines",
    image: img9.url,
    width: 450,
    height: 634,
    cataloguePage: 4,
  },
  {
    model: "CP2311 GR",
    category: "Small & Medium Cups",
    image: img10.url,
    width: 202,
    height: 648,
    cataloguePage: 5,
  },
  {
    model: "CP1928 GB",
    category: "Small & Medium Cups",
    image: img11.url,
    width: 184,
    height: 632,
    cataloguePage: 5,
  },
  {
    model: "CP1929 GR",
    category: "Small & Medium Cups",
    image: img12.url,
    width: 184,
    height: 624,
    cataloguePage: 5,
  },
  {
    model: "CP1515",
    category: "Small & Medium Cups",
    image: img13.url,
    width: 148,
    height: 412,
    cataloguePage: 5,
  },
  {
    model: "CP1883 GB",
    category: "Small & Medium Cups",
    image: img14.url,
    width: 152,
    height: 422,
    cataloguePage: 5,
  },
  {
    model: "CP1816 GR/GB",
    category: "Small & Medium Cups",
    image: img15.url,
    width: 440,
    height: 650,
    cataloguePage: 5,
  },
  {
    model: "CP1817 GB",
    category: "Small & Medium Cups",
    image: img16.url,
    width: 168,
    height: 390,
    cataloguePage: 6,
  },
  {
    model: "CP1911 GR",
    category: "Small & Medium Cups",
    image: img17.url,
    width: 210,
    height: 622,
    cataloguePage: 6,
  },
  {
    model: "CP1821 GR",
    category: "Small & Medium Cups",
    image: img18.url,
    width: 190,
    height: 652,
    cataloguePage: 6,
  },
  {
    model: "CP1822 GR",
    category: "Small & Medium Cups",
    image: img19.url,
    width: 170,
    height: 640,
    cataloguePage: 6,
  },
  {
    model: "CP1892",
    category: "Small & Medium Cups",
    image: img20.url,
    width: 272,
    height: 640,
    cataloguePage: 10,
  },
  {
    model: "CP1881 GB",
    category: "Small & Medium Cups",
    image: img21.url,
    width: 198,
    height: 396,
    cataloguePage: 10,
  },
  {
    model: "CP2032 WB",
    category: "Jumbo Cups",
    image: img22.url,
    width: 247,
    height: 900,
    cataloguePage: 12,
  },
  {
    model: "CP2033 WB",
    category: "Jumbo Cups",
    image: img23.url,
    width: 218,
    height: 900,
    cataloguePage: 12,
  },
  {
    model: "CP1971 GR",
    category: "Jumbo Cups",
    image: img24.url,
    width: 242,
    height: 900,
    cataloguePage: 12,
  },
  {
    model: "CP1994 WB",
    category: "Jumbo Cups",
    image: img25.url,
    width: 225,
    height: 900,
    cataloguePage: 12,
  },
  {
    model: "CP2024 GR",
    category: "Jumbo Cups",
    image: img26.url,
    width: 264,
    height: 900,
    cataloguePage: 13,
  },
  {
    model: "CP2000 GW",
    category: "Jumbo Cups",
    image: img27.url,
    width: 229,
    height: 900,
    cataloguePage: 15,
  },
  {
    model: "CM3138 G",
    category: "Metal Cups",
    image: img28.url,
    width: 270,
    height: 640,
    cataloguePage: 15,
  },
  {
    model: "CM3138 S",
    category: "Metal Cups",
    image: img29.url,
    width: 270,
    height: 634,
    cataloguePage: 15,
  },
  {
    model: "CM3136 G",
    category: "Metal Cups",
    image: img30.url,
    width: 286,
    height: 640,
    cataloguePage: 15,
  },
  {
    model: "CM3147 G",
    category: "Metal Cups",
    image: img31.url,
    width: 162,
    height: 420,
    cataloguePage: 15,
  },
  {
    model: "FM2052",
    category: "Metal Awards and Medals",
    image: img32.url,
    width: 116,
    height: 380,
    cataloguePage: 16,
  },
  {
    model: "FM2047",
    category: "Metal Awards and Medals",
    image: img33.url,
    width: 184,
    height: 398,
    cataloguePage: 16,
  },
  {
    model: "FM2066",
    category: "Metal Awards and Medals",
    image: img34.url,
    width: 146,
    height: 410,
    cataloguePage: 16,
  },
  {
    model: "FM2099",
    category: "Metal Awards and Medals",
    image: img35.url,
    width: 294,
    height: 654,
    cataloguePage: 17,
  },
  {
    model: "FM2085 CRIC",
    category: "Metal Awards and Medals",
    image: img36.url,
    width: 110,
    height: 394,
    cataloguePage: 17,
  },
  {
    model: "FM2085 FB",
    category: "Metal Awards and Medals",
    image: img37.url,
    width: 212,
    height: 594,
    cataloguePage: 17,
  },
  {
    model: "M7002",
    category: "Metal Awards and Medals",
    image: img38.url,
    width: 310,
    height: 290,
    cataloguePage: 17,
  },
  {
    model: "M7004",
    category: "Metal Awards and Medals",
    image: img39.url,
    width: 316,
    height: 320,
    cataloguePage: 17,
  },
  {
    model: "M7007",
    category: "Metal Awards and Medals",
    image: img40.url,
    width: 318,
    height: 350,
    cataloguePage: 17,
  },
  {
    model: "Olympic Medal",
    category: "Metal Awards and Medals",
    image: img41.url,
    width: 1050,
    height: 510,
    cataloguePage: 17,
  },
];

/** Letters and digits only, lower-cased, so "cp 1817", "CP-1817" and "cp1817" all match. */
function normalise(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]/g, "");
}

/** Returns the products in the chosen category whose model number contains the search text. */
export function filterProducts(
  products: Product[],
  category: Category | "All Products",
  search: string,
): Product[] {
  const query = normalise(search);
  return products.filter(
    (product) =>
      (category === "All Products" || product.category === category) &&
      (query === "" || normalise(product.model).includes(query)),
  );
}
