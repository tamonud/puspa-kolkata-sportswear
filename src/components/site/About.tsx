import { Award, Medal, Trophy } from "lucide-react";

import { BUSINESS } from "@/data/business";
import { SectionHeading } from "./SectionHeading";

const RANGE = [
  {
    icon: Trophy,
    title: "Trophies & Cups",
    text: "Pillar trophies, plastic cups, jumbo cups and metal cups.",
  },
  {
    icon: Award,
    title: "Figurines & Awards",
    text: "Flags, sports figurines, diamond awards and metal awards.",
  },
  { icon: Medal, title: "Medals", text: "Medals for sports days, tournaments and ceremonies." },
];

export function About() {
  return (
    <section id="about" className="px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <SectionHeading
        eyebrow="About Us"
        title="A Trophy Showroom for Every Occasion"
        description={`${BUSINESS.name} is a trophy dealership and wholesale business based in ${BUSINESS.location}. Under owner ${BUSINESS.owner}, we supply trophies, cups, figurines, medals and sports awards to customers, retailers and wholesale buyers.`}
      />
      <div className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-3">
        {RANGE.map(({ icon: Icon, title, text }) => (
          <div
            key={title}
            className="rounded-lg border border-border bg-card p-8 text-center transition-shadow hover:shadow-showcase"
          >
            <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-primary text-gold">
              <Icon className="size-6" />
            </div>
            <h3 className="mt-5 text-2xl font-semibold">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
