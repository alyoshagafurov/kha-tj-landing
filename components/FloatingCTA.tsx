"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Sparkle } from "@/components/ui/icons";
import { bookHref } from "@/lib/site";

/**
 * Persistent booking shortcut. A floating pill on desktop and a
 * full-width sticky bar on mobile — both scroll to the booking form
 * and appear once past the hero.
 */
export function FloatingCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 700);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <>
          {/* Desktop floating pill */}
          <motion.a
            href={bookHref}
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ scale: 1.04 }}
            className="group fixed bottom-7 right-7 z-40 hidden items-center gap-3 rounded-full bg-espresso py-3 pl-5 pr-6 shadow-luxe lg:flex"
            aria-label="Book your makeup"
          >
            <Sparkle className="h-4 w-4 text-rosegold-soft" />
            <span className="text-sm font-medium tracking-wide text-cream-50">
              Book Your Makeup
            </span>
          </motion.a>

          {/* Mobile sticky bar */}
          <motion.div
            initial={{ y: 80 }}
            animate={{ y: 0 }}
            exit={{ y: 80 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 bottom-0 z-40 border-t border-white/40 bg-cream/85 px-4 py-3 backdrop-blur-xl lg:hidden"
          >
            <a href={bookHref} className="btn-primary h-12 w-full py-0">
              <span>Book Your Makeup · Записаться</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
