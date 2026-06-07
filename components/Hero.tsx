"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ArrowUpRight, Star, Sparkle } from "@/components/ui/icons";
import { site, bookHref } from "@/lib/site";

const ease = [0.16, 1, 0.3, 1] as const;

const headlineWords = ["Beauty", "that", "feels", "like", "you —"];

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section
      id="top"
      className="relative grain overflow-hidden bg-cream-radial pt-28 lg:pt-32"
    >
      {/* Ambient gradient orbs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <div className="absolute -left-32 top-24 h-[420px] w-[420px] rounded-full bg-blush/40 blur-[120px]" />
        <div className="absolute -right-20 top-40 h-[380px] w-[380px] rounded-full bg-rosegold-soft/40 blur-[130px]" />
        <div className="absolute bottom-0 left-1/3 h-[300px] w-[500px] rounded-full bg-nude-light/50 blur-[120px]" />
      </div>

      <div className="container-luxe relative grid grid-cols-1 items-center gap-12 pb-20 lg:grid-cols-12 lg:gap-8 lg:pb-28">
        {/* ───────── Copy column ───────── */}
        <div className="lg:col-span-6 xl:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.3 }}
            className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 shadow-luxe-sm"
          >
            <Sparkle className="h-3.5 w-3.5 text-rosegold" />
            <span className="text-[11px] font-medium uppercase tracking-luxe text-espresso-soft">
              Premium Makeup Studio · {site.location}
            </span>
          </motion.div>

          <h1 className="mt-7 font-display text-[clamp(2.9rem,7vw,5.5rem)] font-light leading-[1.02] tracking-tight text-espresso">
            <span className="sr-only">Beauty that feels like you — only unforgettable</span>
            <span aria-hidden className="flex flex-wrap gap-x-[0.28em]">
              {headlineWords.map((w, i) => (
                <span key={i} className="overflow-hidden">
                  <motion.span
                    className="inline-block"
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 1, ease, delay: 0.35 + i * 0.08 }}
                  >
                    {w}
                  </motion.span>
                </span>
              ))}
            </span>
            <span aria-hidden className="overflow-hidden">
              <motion.span
                className="mt-1 inline-block italic text-gradient-rose"
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1, ease, delay: 0.78 }}
              >
                only unforgettable
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.95 }}
            className="mt-7 max-w-md text-base leading-relaxed text-espresso-soft text-pretty sm:text-lg"
          >
            Bridal, evening and editorial artistry by {site.name}. A serene, private
            experience that leaves you radiant, confident, and entirely yourself.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 1.1 }}
            className="mt-9 flex flex-col items-start gap-4 sm:flex-row sm:items-center"
          >
            <MagneticButton
              href={bookHref}
              className="btn-primary group w-full sm:w-auto"
              ariaLabel="Book your makeup appointment"
            >
              <span>Book Your Makeup</span>
              <span className="text-cream-200/70">· Записаться</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-500 ease-luxe group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </MagneticButton>
            <a href="#portfolio" className="btn-ghost w-full sm:w-auto">
              View Portfolio
            </a>
          </motion.div>

          {/* Inline social proof */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.3 }}
            className="mt-10 flex items-center gap-5"
          >
            <div className="flex -space-x-3">
              {[
                "1488426862026-3ee34a7d66df",
                "1494790108377-be9c29b29330",
                "1534528741775-53994a69daeb",
                "1492633423870-43d1cd2775e7",
              ].map((id) => (
                <span
                  key={id}
                  className="relative h-10 w-10 overflow-hidden rounded-full ring-2 ring-cream-50"
                >
                  <Image
                    src={`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=80&q=80`}
                    alt=""
                    fill
                    sizes="40px"
                    className="object-cover"
                  />
                </span>
              ))}
            </div>
            <div>
              <div className="flex items-center gap-0.5 text-rosegold">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5" />
                ))}
              </div>
              <p className="mt-0.5 text-[13px] text-espresso-soft">
                <span className="font-medium text-espresso">1,500+</span> women styled · loved 5.0
              </p>
            </div>
          </motion.div>
        </div>

        {/* ───────── Visual column ───────── */}
        <div className="relative lg:col-span-6 xl:col-span-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.2, ease, delay: 0.5 }}
            className="relative mx-auto aspect-[4/5] w-full max-w-[460px]"
          >
            {/* Main portrait */}
            <div className="relative h-full w-full overflow-hidden rounded-[2rem] shadow-luxe ring-1 ring-white/50">
              <Image
                src="https://images.unsplash.com/photo-1457972729786-0411a3b2b626?auto=format&fit=crop&w=1000&q=85"
                alt="Luxury bridal makeup by kha.tj"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 460px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/25 via-transparent to-transparent" />
            </div>

            {/* Floating rating card */}
            <motion.div
              animate={reduce ? {} : { y: [0, -12, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="glass absolute -left-4 top-12 rounded-2xl px-5 py-4 shadow-card sm:-left-8"
            >
              <div className="flex items-center gap-1 text-rosegold">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3 w-3" />
                ))}
              </div>
              <p className="mt-1 font-display text-2xl font-medium leading-none text-espresso">5.0</p>
              <p className="text-[11px] uppercase tracking-wide text-espresso-soft">320+ reviews</p>
            </motion.div>

            {/* Floating "available" card */}
            <motion.div
              animate={reduce ? {} : { y: [0, 14, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="glass absolute -right-3 bottom-16 rounded-2xl px-5 py-4 shadow-card sm:-right-6"
            >
              <div className="flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                </span>
                <span className="text-[11px] font-medium uppercase tracking-wide text-espresso">
                  Booking 2026
                </span>
              </div>
              <p className="mt-1 max-w-[120px] text-[12px] leading-snug text-espresso-soft">
                Limited dates available this season
              </p>
            </motion.div>

            {/* Decorative ring */}
            <div className="pointer-events-none absolute -right-10 -top-10 -z-10 h-40 w-40 rounded-full border border-rosegold/30" />
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="container-luxe hidden items-center gap-3 pb-10 lg:flex"
      >
        <span className="text-[11px] uppercase tracking-luxe text-espresso-soft/70">Scroll</span>
        <div className="relative h-10 w-px overflow-hidden bg-espresso/15">
          <motion.span
            animate={{ y: ["-100%", "100%"] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-x-0 h-4 bg-rosegold"
          />
        </div>
      </motion.div>
    </section>
  );
}
