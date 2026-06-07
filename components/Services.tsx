"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArrowUpRight, Check } from "@/components/ui/icons";
import { services } from "@/lib/data";
import { bookHref } from "@/lib/site";

export function Services() {
  return (
    <section id="services" className="relative py-20 lg:py-28">
      <div className="container-luxe">
        <SectionHeading
          eyebrow="Signature Services"
          title={
            <>
              Artistry for your every <span className="italic text-gradient-rose">moment</span>
            </>
          }
          description="From the morning you say yes to the night you celebrate — a curated menu of looks, each crafted to your skin, your features and your story."
        />

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-20">
          {services.map((service, i) => (
            <Reveal key={service.id} delay={i * 0.08}>
              <motion.article
                whileHover="hover"
                initial="rest"
                animate="rest"
                className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-espresso/8 bg-cream-50 shadow-luxe-sm transition-shadow duration-500 hover:shadow-luxe"
              >
                {/* Image */}
                <div className="relative aspect-[16/11] overflow-hidden">
                  <motion.div
                    variants={{ rest: { scale: 1 }, hover: { scale: 1.06 } }}
                    transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </motion.div>
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso/55 via-espresso/5 to-transparent" />

                  <span className="absolute left-5 top-5 font-display text-sm font-medium tracking-luxe text-cream-50/80">
                    {service.index}
                  </span>
                  <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                    <div>
                      <p className="text-[11px] uppercase tracking-luxe text-cream-200/80">
                        {service.subtitle}
                      </p>
                      <h3 className="mt-1 font-display text-3xl font-light text-cream-50">
                        {service.title}
                      </h3>
                    </div>
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-cream-50/90 text-espresso transition-all duration-500 ease-luxe group-hover:bg-rose-gradient group-hover:text-cream-50">
                      <ArrowUpRight className="h-5 w-5" />
                    </span>
                  </div>
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <p className="text-[15px] leading-relaxed text-espresso-soft">
                    {service.description}
                  </p>

                  <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2.5">
                    {service.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-[13px] text-espresso">
                        <Check className="h-3.5 w-3.5 shrink-0 text-rosegold" />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 flex items-center justify-between border-t border-espresso/8 pt-5">
                    <div>
                      <p className="font-display text-xl font-medium text-espresso">
                        {service.price}
                      </p>
                      <p className="text-[12px] text-espresso-soft">{service.duration}</p>
                    </div>
                    <a
                      href={bookHref}
                      className="inline-flex items-center gap-1.5 text-[13px] font-medium text-espresso transition-colors hover:text-rosegold"
                    >
                      Reserve
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
