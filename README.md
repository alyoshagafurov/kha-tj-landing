# kha.tj — Premium Makeup Artistry

A high-end, conversion-focused landing page for a luxury women's makeup brand.
Built to look and feel like a $10,000+ premium agency build.

![kha.tj](https://images.unsplash.com/photo-1457972729786-0411a3b2b626?auto=format&fit=crop&w=1200&q=80)

## ✨ Highlights

- **Cinematic hero** with staggered word reveals, floating glass cards & ambient gradient orbs
- **Trust layer** — animated stat counters, a draggable before/after slider, and 5-star testimonials
- **Signature services** with elegant image-zoom hover cards and per-service WhatsApp deep-links
- **Editorial portfolio** — masonry gallery with luxe hover transitions
- **Emotional "Why kha.tj"** section on a deep espresso contrast canvas
- **Smart booking form** that composes a pre-filled WhatsApp / Telegram message
- **Animated FAQ** accordion, refined footer with final CTA
- **Conversion extras** — magnetic buttons, scroll-progress bar, floating + sticky mobile CTA
- Fully **responsive**, **SEO-optimized** (metadata, JSON-LD, sitemap, robots) and **accessible** (reduced-motion aware)

## 🛠 Tech Stack

| | |
|---|---|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS 3.4 (custom luxury design tokens) |
| Animation | Framer Motion 11 |
| Fonts | Cormorant Garamond (display) + Jost (sans) via `next/font` |
| Images | `next/image` (AVIF/WebP, Unsplash) |

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build && npm run start   # production
```

## ⚙️ Configuration

All brand identity, contact numbers and social handles live in one place:

- **`lib/site.ts`** — name, WhatsApp / Telegram / Instagram, phone, email, hours
- **`lib/data.ts`** — services, portfolio, testimonials, FAQ, stats
- **`tailwind.config.ts`** — the luxury color & motion design system

> Replace the placeholder phone (`992900000000`) and Telegram handle with your
> real ones to make every "Book" button and the booking form go live.
> Swap the Unsplash `image` URLs in `lib/data.ts` with your own studio photography.

## 📁 Structure

```
app/
  layout.tsx        Root layout · fonts · SEO metadata · JSON-LD
  page.tsx          Section composition
  globals.css       Design tokens, components & utilities
  sitemap.ts / robots.ts
components/
  Navbar · Hero · LogoMarquee · TrustSection · Services
  Portfolio · WhyChoose · Testimonials · Booking · FAQ · Footer · FloatingCTA
  ui/               Reveal · MagneticButton · SectionHeading · Counter
                    BeforeAfter · ScrollProgress · icons
lib/
  site.ts · data.ts · utils.ts
```

## 🎨 Design System

- **Palette** — cream, nude, blush, rose-gold accents, deep espresso for contrast
- **Type** — elegant serif display + clean geometric sans
- **Motion** — `cubic-bezier(0.16, 1, 0.3, 1)` luxe easing, reveal-on-scroll, magnetic hovers
- **Texture** — subtle film grain, soft gradient orbs, glassmorphism used sparingly

---

Crafted with care for women who shine.
