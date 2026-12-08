// Business details supplied by the owner. Do not add an address, hours or prices that were not supplied.
export const BUSINESS = {
  name: "PUSPA SPORTS KOLKATA",
  shortName: "Puspa Sports",
  category: "Trophy Dealerships & Wholesale",
  owner: "Manas Chakraborty",
  phoneDisplay: "+91 98747 77263",
  phoneHref: "tel:+919874777263",
  location: "Kolkata, West Bengal, India",
  mapsUrl: "https://maps.app.goo.gl/ifNg61Q1MjHVuUbK7",
  // The owner confirmed this number is on WhatsApp.
  whatsappNumber: "919874777263",
} as const;

/** Link that opens a WhatsApp chat with the business, with the message already typed. */
export function whatsappLink(message: string): string {
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
