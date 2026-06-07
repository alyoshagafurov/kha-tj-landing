"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { navLinks, site, bookHref } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div
        className={cn(
          "transition-all duration-500 ease-luxe",
          scrolled
            ? "border-b border-white/40 bg-cream/70 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <nav className="container-luxe flex h-[72px] items-center justify-between lg:h-20">
          {/* Wordmark */}
          <a href="#top" className="group flex items-baseline gap-[2px]" aria-label={`${site.name} home`}>
            <span className="font-display text-2xl font-medium tracking-tight text-espresso lg:text-[28px]">
              kha
            </span>
            <span className="font-display text-2xl font-light text-rosegold lg:text-[28px]">.tj</span>
            <span className="ml-2 hidden text-[10px] font-medium uppercase tracking-luxe text-espresso-soft/70 lg:inline">
              {site.tagline}
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden items-center gap-9 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative text-[13px] font-medium tracking-wide text-espresso-soft transition-colors hover:text-espresso"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-rosegold transition-all duration-500 ease-luxe group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden items-center gap-3 lg:flex">
            <a href={bookHref} className="btn-primary px-6 py-3 text-[13px]">
              Book Your Makeup
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen((v) => !v)}
            className="relative z-50 flex h-10 w-10 items-center justify-center lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            <div className="flex flex-col items-end gap-[6px]">
              <motion.span
                animate={open ? { rotate: 45, y: 7, width: 24 } : { rotate: 0, y: 0, width: 24 }}
                className="block h-[1.5px] bg-espresso"
              />
              <motion.span
                animate={open ? { opacity: 0 } : { opacity: 1, width: 16 }}
                className="block h-[1.5px] w-4 bg-espresso"
              />
              <motion.span
                animate={open ? { rotate: -45, y: -7, width: 24 } : { rotate: 0, y: 0, width: 20 }}
                className="block h-[1.5px] w-5 bg-espresso"
              />
            </div>
          </button>
        </nav>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-40 bg-cream-radial lg:hidden"
          >
            <div className="grain absolute inset-0" />
            <div className="container-luxe flex h-full flex-col justify-center gap-2 pt-20">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.07, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="border-b border-espresso/10 py-5 font-display text-4xl font-light text-espresso"
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                href={bookHref}
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="btn-primary mt-8 w-full"
              >
                Book Your Makeup · Записаться
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
