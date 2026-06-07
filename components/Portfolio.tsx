"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArrowUpRight } from "@/components/ui/icons";
import { portfolio } from "@/lib/data";
import { bookHref } from "@/lib/site";
import { cn } from "@/lib/utils";

const spanClass: Record<string, string> = {
  tall: "row-span-2",
  wide: "sm:col-span-2",
  regular: "",
};

export function Portfolio() {
  return (
    <section id="portfolio" className="relative overflow-hidden bg-cream-200/40 py-20 lg:py-28">
      <div className="container-luxe">
        <div className="flex flex-col items-end justify-between gap-8 lg:flex-row">
          <SectionHeading
            align="left"
            eyebrow="Selected Work"
            title={
              <>
                A gallery of <span className="italic text-gradient-rose">transformations</span>
              </>
            }
            description="Bridal, editorial and evening looks — each a study in light, texture and confidence."
            className="max-w-2xl"
          />
          <Reveal delay={0.2}>
            <a href={bookHref} className="btn-ghost whitespace-nowrap">
              Book a session
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </Reveal>
        </div>

        <div className="mt-14 grid auto-rows-[220px] grid-cols-2 gap-4 sm:auto-rows-[260px] sm:gap-5 lg:grid-cols-3 lg:auto-rows-[280px]">
          {portfolio.map((item, i) => (
            <Reveal
              key={item.id}
              delay={(i % 3) * 0.08}
              className={cn("group", spanClass[item.span])}
            >
              <motion.div
                whileHover="hover"
                initial="rest"
                className="relative h-full w-full cursor-pointer overflow-hidden rounded-2xl shadow-luxe-sm"
              >
                <motion.div
                  variants={{ rest: { scale: 1 }, hover: { scale: 1.08 } }}
                  transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0"
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                </motion.div>

                <motion.div
                  variants={{ rest: { opacity: 0.15 }, hover: { opacity: 0.7 } }}
                  transition={{ duration: 0.6 }}
                  className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/20 to-transparent"
                />

                <motion.div
                  variants={{
                    rest: { y: 14, opacity: 0 },
                    hover: { y: 0, opacity: 1 },
                  }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-x-5 bottom-5 flex items-end justify-between"
                >
                  <div>
                    <p className="text-[10px] uppercase tracking-luxe text-cream-200/80">
                      {item.category}
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-light text-cream-50">
                      {item.title}
                    </h3>
                  </div>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-cream-50/90 text-espresso">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </motion.div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
