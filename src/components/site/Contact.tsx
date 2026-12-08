import { MapPin, MessageCircle, Navigation, Phone, User } from "lucide-react";

import { Button } from "@/components/ui/button";
import { BUSINESS, whatsappLink } from "@/data/business";
import { SectionHeading } from "./SectionHeading";

export function Contact() {
  return (
    <section
      id="contact"
      className="border-t border-border bg-secondary/50 px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
    >
      <SectionHeading
        eyebrow="Contact"
        title="Call Us for a Quote"
        description="Note the model number of the product you like, then call or WhatsApp us to request a quote."
      />

      <div className="mx-auto mt-12 max-w-2xl rounded-xl border border-gold/50 bg-card p-8 text-center shadow-showcase sm:p-12">
        <h3 className="text-3xl font-semibold tracking-wide sm:text-4xl">{BUSINESS.name}</h3>
        <p className="mt-1 text-xs font-semibold uppercase tracking-[0.26em] text-gold-deep">
          {BUSINESS.category}
        </p>

        <dl className="mx-auto mt-8 grid max-w-sm gap-4 text-left">
          <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4">
            <User className="size-5 text-gold-deep" />
            <div>
              <dt className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Owner</dt>
              <dd className="font-medium">{BUSINESS.owner}</dd>
            </div>
          </div>
          <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4">
            <Phone className="size-5 text-gold-deep" />
            <div>
              <dt className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Phone</dt>
              <dd className="font-medium">{BUSINESS.phoneDisplay}</dd>
            </div>
          </div>
          <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4">
            <MapPin className="size-5 text-gold-deep" />
            <div>
              <dt className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                Location
              </dt>
              <dd className="font-medium">{BUSINESS.location}</dd>
            </div>
          </div>
        </dl>

        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
          <Button asChild variant="gold" size="xl">
            <a href={BUSINESS.phoneHref}>
              <Phone />
              Call Now
            </a>
          </Button>
          <Button asChild size="xl">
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
          <Button asChild variant="outline" size="xl" className="border-primary text-primary">
            <a href={BUSINESS.mapsUrl} target="_blank" rel="noopener noreferrer">
              <Navigation />
              Get Directions
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
