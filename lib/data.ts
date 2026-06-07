/**
 * Content layer — services, portfolio, testimonials, FAQ, stats.
 * Imagery uses Unsplash (whitelisted in next.config). Replace `image`
 * URLs with your own studio photography for production.
 */

export type Service = {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  price: string;
  duration: string;
  features: string[];
  image: string;
};

export const services: Service[] = [
  {
    id: "bridal",
    index: "01",
    title: "Bridal Makeup",
    subtitle: "Your once-in-a-lifetime look",
    description:
      "A flawless, long-wearing bridal look designed around your dress, your features and the light of your day. Includes trial session and on-location artistry.",
    price: "from 1 200 TJS",
    duration: "120 min · trial included",
    features: ["Pre-wedding trial", "Long-wear formula", "On-location service", "Touch-up kit"],
    image:
      "https://images.unsplash.com/photo-1457972729786-0411a3b2b626?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "evening",
    index: "02",
    title: "Evening Makeup",
    subtitle: "Glamour for every occasion",
    description:
      "Sculpted, luminous and camera-ready. Perfect for galas, celebrations and nights you'll want to remember. Bold or soft — your story, your way.",
    price: "from 450 TJS",
    duration: "75 min",
    features: ["Custom intensity", "Lash application", "HD finish", "Setting for 12h+"],
    image:
      "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "photoshoot",
    index: "03",
    title: "Photoshoot Makeup",
    subtitle: "Editorial & campaign ready",
    description:
      "Makeup engineered for the camera — dimensional, true-to-tone under any lighting. Trusted by photographers for editorials, lookbooks and brand shoots.",
    price: "from 600 TJS",
    duration: "90 min",
    features: ["Lighting-tested", "Concept collaboration", "On-set retouch", "Multiple looks"],
    image:
      "https://images.unsplash.com/photo-1503236823255-94609f598e71?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "everyday",
    index: "04",
    title: "Everyday Luxury",
    subtitle: "Effortless, elevated you",
    description:
      "A refined natural look that celebrates your skin — soft, radiant and quietly expensive. Includes a personal tutorial so you can recreate it at home.",
    price: "from 350 TJS",
    duration: "60 min",
    features: ["Skin-first approach", "Mini tutorial", "Product guidance", "Natural radiance"],
    image:
      "https://images.unsplash.com/photo-1522338242992-e1a54906a8da?auto=format&fit=crop&w=1200&q=80",
  },
];

export type PortfolioItem = {
  id: string;
  title: string;
  category: string;
  image: string;
  span: "tall" | "wide" | "regular";
};

export const portfolio: PortfolioItem[] = [
  {
    id: "p1",
    title: "Soft Bridal Glow",
    category: "Bridal",
    span: "tall",
    image:
      "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "p2",
    title: "Golden Hour Editorial",
    category: "Editorial",
    span: "regular",
    image:
      "https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "p3",
    title: "Smoked Rose Evening",
    category: "Evening",
    span: "regular",
    image:
      "https://images.unsplash.com/photo-1526758097130-bab247274f58?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "p4",
    title: "Luminous Skin Study",
    category: "Everyday",
    span: "wide",
    image:
      "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "p5",
    title: "Couture Campaign",
    category: "Editorial",
    span: "tall",
    image:
      "https://images.unsplash.com/photo-1457972729786-0411a3b2b626?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "p6",
    title: "Velvet Lip Drama",
    category: "Evening",
    span: "regular",
    image:
      "https://images.unsplash.com/photo-1583001931096-959e9a1a6223?auto=format&fit=crop&w=900&q=80",
  },
];

export type Testimonial = {
  id: string;
  name: string;
  role: string;
  quote: string;
  rating: number;
  image: string;
};

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Madina R.",
    role: "Bride · Dushanbe",
    rating: 5,
    quote:
      "I have never felt more like myself — only elevated. My makeup lasted from the morning ceremony to the very last dance. Every guest asked who did it.",
    image:
      "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=200&q=80",
  },
  {
    id: "t2",
    name: "Sabrina K.",
    role: "Model · Editorial shoot",
    rating: 5,
    quote:
      "The most professional artist I've worked with. The skin looked unreal on camera — luminous, true, and effortless. Pure artistry and calm energy.",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
  },
  {
    id: "t3",
    name: "Nilufar S.",
    role: "Evening event",
    rating: 5,
    quote:
      "From the studio ambiance to the final mirror moment — it felt like a private luxury experience. I booked again on the spot. Worth every som.",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
  },
];

export const stats = [
  { value: 1500, suffix: "+", label: "Faces beautified" },
  { value: 8, suffix: " yrs", label: "Of artistry" },
  { value: 320, suffix: "+", label: "Brides styled" },
  { value: 5.0, suffix: "★", label: "Average rating", decimals: 1 },
];

export const whyPoints = [
  {
    title: "Tailored to you",
    description:
      "Every look is designed around your features, your skin and your story — never a template. We listen first, then create.",
  },
  {
    title: "Luxury products only",
    description:
      "We work exclusively with premium, skin-loving formulas from the world's finest houses — comfortable, photo-true, and long-wearing.",
  },
  {
    title: "A calm, private experience",
    description:
      "An unhurried, serene atmosphere where you are the only focus. Refreshments, soft music, and complete attention to you.",
  },
  {
    title: "Camera & life proof",
    description:
      "Tested under studio lights and golden hour alike. Your makeup holds flawlessly from the first photo to the final goodbye.",
  },
];

export const faqs = [
  {
    q: "How do I book an appointment?",
    a: "Simply tap any “Book” button and fill in the short form with your date and desired look. We'll confirm your slot and discuss every detail. A small deposit secures your booking.",
  },
  {
    q: "Do you offer on-location and bridal trials?",
    a: "Yes. For brides we include a pre-wedding trial and offer on-location artistry so you can relax at home or your venue. On-location service is available across Dushanbe and surrounding areas.",
  },
  {
    q: "Which products do you use?",
    a: "Only premium, professional formulas selected for comfort, longevity and a flawless finish on camera. If you have sensitive skin or preferences, let us know — we tailor every product to you.",
  },
  {
    q: "How long does makeup last?",
    a: "Our looks are built to last 12+ hours using long-wear techniques and setting systems — through ceremonies, shoots and celebrations, from first light to last dance.",
  },
  {
    q: "What is your cancellation policy?",
    a: "Life happens. Reschedule free of charge up to 48 hours before your appointment. Deposits are transferable to your new date within 60 days.",
  },
];
