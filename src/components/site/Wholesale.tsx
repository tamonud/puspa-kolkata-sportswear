import { Boxes, Handshake, PackageSearch, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { BUSINESS } from "@/data/business";

const ENQUIRY_TOPICS = [
  {
    icon: PackageSearch,
    title: "Product Availability",
    text: "Ask whether a model from the catalogue is currently available.",
  },
  {
    icon: Boxes,
    title: "Bulk Requirements",
    text: "Tell us the models and quantities you need for your event or shop.",
  },
  {
    icon: Handshake,
    title: "Dealership Opportunities",
    text: "Retailers and wholesale buyers can ask about becoming a dealer.",
  },
];

export function Wholesale() {
  return (
    <section
      id="wholesale"
      className="bg-gradient-navy px-4 py-20 text-primary-foreground sm:px-6 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-6xl rounded-xl border border-gold/40 p-6 sm:p-10 lg:p-14">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">Wholesale</p>
          <h2 className="mt-3 text-4xl font-semibold leading-tight text-balance sm:text-5xl">
            Wholesale Trophy Enquiries &amp; Dealership Opportunities
          </h2>
          <div className="mx-auto mt-5 h-px w-24 bg-gradient-gold" />
          <p className="mt-5 text-base leading-relaxed text-primary-foreground/75 sm:text-lg">
            Customers, retailers and wholesale buyers are welcome to call us to enquire about
            product availability, bulk requirements and dealership opportunities.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {ENQUIRY_TOPICS.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="rounded-lg border border-primary-foreground/15 bg-navy-deep/50 p-6"
            >
              <Icon className="size-7 text-gold" />
              <h3 className="mt-4 text-2xl font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-primary-foreground/70">{text}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center gap-3 text-center">
          <Button asChild variant="gold" size="xl">
            <a href={BUSINESS.phoneHref}>
              <Phone />
              Call for Wholesale Enquiry
            </a>
          </Button>
          <p className="text-sm text-primary-foreground/70">
            {BUSINESS.phoneDisplay} · Ask for {BUSINESS.owner}
          </p>
        </div>
      </div>
    </section>
  );
}
