import { createFileRoute } from "@tanstack/react-router";

import { About } from "@/components/site/About";
import { Catalogue } from "@/components/site/Catalogue";
import { Contact } from "@/components/site/Contact";
import { Gallery } from "@/components/site/Gallery";
import { Hero } from "@/components/site/Hero";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { Wholesale } from "@/components/site/Wholesale";

const TITLE = "PUSPA SPORTS KOLKATA | Trophies, Cups, Medals & Sports Awards";
const DESCRIPTION =
  "Trophy dealership and wholesale in Kolkata. Browse pillar trophies, cups, figurines, metal awards and medals, then call +91 98747 77263 for wholesale enquiries.";

// The whole website is this one page. The catalogue's category and search text are
// kept in the address (?category=…&q=…) so a filtered view can be shared or reloaded.
export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { category?: string; q?: string } => {
    // A search such as "3147" arrives as a number, so both values are read as text.
    const asText = (value: unknown) =>
      typeof value === "string" || typeof value === "number" ? String(value) : "";
    const category = asText(search["category"]);
    const q = asText(search["q"]);
    return {
      ...(category !== "" ? { category } : {}),
      ...(q !== "" ? { q } : {}),
    };
  },
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const { category, q } = Route.useSearch();
  const navigate = Route.useNavigate();

  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main>
        <Hero />
        <About />
        <Catalogue
          category={category}
          search={q}
          onChange={(next) =>
            void navigate({ to: ".", search: next, replace: true, resetScroll: false })
          }
        />
        <Wholesale />
        <Gallery />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  );
}
