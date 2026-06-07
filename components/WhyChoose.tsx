"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ArrowUpRight, Sparkle } from "@/components/ui/icons";
import { whyPoints } from "@/lib/data";
import { site, bookHref } from "@/lib/site";

export function WhyChoose() {
  return (
    <section
      id="why"
      className="grain relative overflow-hidden bg-espresso py-20 text-cream-50 lg:py-28"
    >
      {/* Ambient warmth */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute -right-20 top-0 h-[420px] w-[420px] rounded-full bg-rosegold/20 blur-[140px]" />
        <div className="absolute -left-24 bottom-0 h-[360px] w-[360px] rounded-full bg-blush/10 blur-[140px]" />
      </div>

      <div className="container-luxe relative grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
        {/* Left: narrative + image */}
        <div className="lg:col-span-5">
          <Reveal>
            <span className="eyebrow text-rosegold-soft">Why women choose us</span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-5 font-display text-4xl font-light leading-[1.05] tracking-tight sm:text-5xl lg:text-[3.4rem]">
              More than makeup.
              <br />
              <span className="italic text-rosegold-soft">A feeling you keep.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 max-w-md text-base leading-relaxed text-cream-200/70 text-pretty">
              The mirror moment should give you chills — the soft gasp, the new
              confidence, the version of you that walks taller. That is what {site.name}
              creates, every single time.
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="relative mt-10 aspect-[5/4] w-full max-w-sm overflow-hidden rounded-[1.75rem] ring-1 ring-white/10">
              <Image
                src="https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=900&q=80"
                alt="Makeup artistry detail by kha.tj"
                fill
                sizes="(max-width: 1024px) 90vw, 384px"
                className="object-cover"
              />
              <div className="glass absolute bottom-4 left-4 flex items-center gap-2 rounded-full px-4 py-2">
                <Sparkle className="h-3.5 w-3.5 text-rosegold" />
                <span className="text-[11px] font-medium uppercase tracking-wide text-espresso">
                  Crafted by hand
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="mt-10">
              <MagneticButton
                href={bookHref}
                className="group inline-flex items-center gap-2 rounded-full bg-cream-50 px-8 py-4 text-sm font-medium tracking-wide text-espresso transition-all duration-500 ease-luxe hover:shadow-glow"
                ariaLabel="Book your experience"
              >
                <span>Book your experience</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-500 ease-luxe group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </MagneticButton>
            </div>
          </Reveal>
        </div>

        {/* Right: reasons */}
        <div className="lg:col-span-6 lg:col-start-7">
          <div className="flex flex-col">
            {whyPoints.map((point, i) => (
              <Reveal key={point.title} delay={i * 0.08}>
                <motion.div
                  className="group grid grid-cols-[auto_1fr] gap-6 border-b border-white/10 py-7 first:border-t"
                  whileHover={{ x: 6 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  <span className="font-display text-2xl font-light text-rosegold-soft/60">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-display text-2xl font-light text-cream-50">
                      {point.title}
                    </h3>
                    <p className="mt-2 max-w-md text-[15px] leading-relaxed text-cream-200/65">
                      {point.description}
                    </p>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
