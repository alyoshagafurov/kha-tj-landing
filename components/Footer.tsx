"use client";

import { Reveal } from "@/components/ui/Reveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ArrowUpRight } from "@/components/ui/icons";
import { services } from "@/lib/data";
import { navLinks, site, bookHref } from "@/lib/site";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-espresso text-cream-50">
      {/* Final CTA strip */}
      <div className="grain relative border-b border-white/10">
        <div className="pointer-events-none absolute inset-0" aria-hidden>
          <div className="absolute left-1/2 top-0 h-[300px] w-[600px] -translate-x-1/2 rounded-full bg-rosegold/15 blur-[140px]" />
        </div>
        <div className="container-luxe relative flex flex-col items-center py-20 text-center lg:py-28">
          <Reveal>
            <span className="eyebrow text-rosegold-soft">Your glow awaits</span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-6 font-display text-[clamp(2.4rem,6vw,4.5rem)] font-light leading-[1.04] tracking-tight">
              Ready to feel
              <br />
              <span className="italic text-rosegold-soft">absolutely radiant?</span>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 max-w-md text-base leading-relaxed text-cream-200/70">
              Secure your date with {site.name} and step into the most confident
              version of you.
            </p>
          </Reveal>
          <Reveal delay={0.24}>
            <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row">
              <MagneticButton
                href={bookHref}
                className="group inline-flex items-center gap-2 rounded-full bg-cream-50 px-9 py-4 text-sm font-medium tracking-wide text-espresso transition-all duration-500 ease-luxe hover:shadow-glow"
                ariaLabel="Book your makeup appointment"
              >
                <span>Book Your Makeup</span>
                <span className="text-espresso-soft">· Записаться</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-500 ease-luxe group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </MagneticButton>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Footer grid */}
      <div className="container-luxe relative py-16">
        <div className="grid grid-cols-2 gap-10 lg:grid-cols-12">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-4">
            <a href="#top" className="flex items-baseline gap-[2px]">
              <span className="font-display text-3xl font-medium tracking-tight text-cream-50">
                kha
              </span>
              <span className="font-display text-3xl font-light text-rosegold-soft">.tj</span>
            </a>
            <p className="mt-5 max-w-xs text-[15px] leading-relaxed text-cream-200/60">
              Premium makeup artistry in {site.location}. Bridal, evening &amp;
              editorial looks designed to make you unforgettable.
            </p>
          </div>

          {/* Explore */}
          <div className="lg:col-span-3 lg:col-start-7">
            <h3 className="text-[11px] font-medium uppercase tracking-luxe text-rosegold-soft/70">
              Explore
            </h3>
            <ul className="mt-5 space-y-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-[15px] text-cream-200/70 transition-colors hover:text-cream-50"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-medium uppercase tracking-luxe text-rosegold-soft/70">
              Services
            </h3>
            <ul className="mt-5 space-y-3">
              {services.map((s) => (
                <li key={s.id}>
                  <a
                    href="#services"
                    className="text-[15px] text-cream-200/70 transition-colors hover:text-cream-50"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Studio */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-medium uppercase tracking-luxe text-rosegold-soft/70">
              Studio
            </h3>
            <ul className="mt-5 space-y-3 text-[15px] text-cream-200/70">
              <li>{site.location}</li>
              <li className="text-cream-200/50">{site.bookingHours}</li>
              <li>
                <a
                  href={bookHref}
                  className="inline-flex items-center gap-1.5 text-cream-50 transition-colors hover:text-rosegold-soft"
                >
                  Book an appointment
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-[13px] text-cream-200/50 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p className="flex items-center gap-2">
            Crafted with care for women who shine
          </p>
        </div>
      </div>
    </footer>
  );
}
