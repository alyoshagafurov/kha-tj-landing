"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Plus } from "@/components/ui/icons";
import { faqs } from "@/lib/data";
import { bookHref } from "@/lib/site";
import { cn } from "@/lib/utils";

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-20 lg:py-28">
      <div className="container-luxe">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Heading + CTA */}
          <div className="lg:col-span-5">
            <SectionHeading
              align="left"
              eyebrow="Good to know"
              title={
                <>
                  Questions, <span className="italic text-gradient-rose">answered</span>
                </>
              }
              description="Everything you need to feel confident before your appointment. Still curious? We're a message away."
            />
            <Reveal delay={0.2}>
              <a href={bookHref} className="btn-primary mt-8 inline-flex">
                Ask us anything
              </a>
            </Reveal>
          </div>

          {/* Accordion */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-espresso/10 border-y border-espresso/10">
              {faqs.map((item, i) => {
                const isOpen = open === i;
                return (
                  <Reveal key={item.q} delay={i * 0.05}>
                    <div>
                      <button
                        onClick={() => setOpen(isOpen ? null : i)}
                        className="flex w-full items-center justify-between gap-6 py-6 text-left"
                        aria-expanded={isOpen}
                      >
                        <span
                          className={cn(
                            "font-display text-xl font-light transition-colors sm:text-2xl",
                            isOpen ? "text-rosegold-dark" : "text-espresso",
                          )}
                        >
                          {item.q}
                        </span>
                        <motion.span
                          animate={{ rotate: isOpen ? 45 : 0 }}
                          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                          className={cn(
                            "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors",
                            isOpen
                              ? "border-transparent bg-rose-gradient text-cream-50"
                              : "border-espresso/15 text-espresso",
                          )}
                        >
                          <Plus className="h-4 w-4" />
                        </motion.span>
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                            className="overflow-hidden"
                          >
                            <p className="max-w-prose2 pb-7 text-[15px] leading-relaxed text-espresso-soft">
                              {item.a}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
