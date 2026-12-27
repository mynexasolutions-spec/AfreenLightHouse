import type { IconName } from "@/components/icons";

export const site = {
  name: "Afreen Light House",
  phones: ["9368534430", "8958049416"],
  /** Number that receives WhatsApp enquiries, with country code. */
  whatsapp: "919368534430",
  email: "tofeeka761@gmail.com",
  instagram: {
    handle: "@afreenlighthouse0",
    url: "https://www.instagram.com/afreenlighthouse0",
  },
  address: "Shakti Nagar, Puchdi Road, Ramnagar, Jim Corbett - 244715",
};

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/#products" },
  { label: "Services", href: "/#services" },
  { label: "Why Choose Us", href: "/#why-us" },
  { label: "Gallery", href: "/gallery" },
  { label: "About Us", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

/** Shown in the Services section and in the navbar's Services menu. */
export const services: { icon: IconName; label: string; href: string }[] = [
  { icon: "spotlight", label: "Rental Lights", href: "/#product-lights" },
  { icon: "tent", label: "Decorations", href: "/gallery" },
  { icon: "equipment", label: "Decoration Equipment", href: "/#services" },
  { icon: "heater", label: "Rental Heaters", href: "/#product-heater" },
  { icon: "cooler", label: "Rental Coolers", href: "/#product-cooler" },
];

export const productNames = [
  "Luxury Light Decoration",
  "Generator (62.5–125 kVA)",
  "Mushroom Heater (Gas)",
  "Mushroom Heater (Electric)",
  "Cooler",
  "Mist Fan",
];

export function whatsappUrl(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
