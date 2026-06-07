/**
 * Central site configuration — brand identity & studio details.
 * Contact channels are intentionally omitted; wire them up later if needed.
 */
export const site = {
  name: "kha.tj",
  brand: "KHA",
  tagline: "Makeup Artistry",
  domain: "kha.tj",
  url: "https://kha.tj",
  description:
    "kha.tj — premium makeup artistry. Bridal, evening, editorial and everyday luxury makeup crafted to make you feel unforgettable.",
  location: "Dushanbe, Tajikistan",
  bookingHours: "Mon – Sat · 9:00 – 20:00",
} as const;

export const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Why kha.tj", href: "#why" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
] as const;

/** Where every "Book" call-to-action points — the on-page booking form. */
export const bookHref = "#book";
