"use client";

import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Star, Quote } from "@/components/ui/icons";
import { testimonials } from "@/lib/data";

export function Testimonials() {
  return (
    <section id="reviews" className="relative py-20 lg:py-28">
      <div className="container-luxe">
        <SectionHeading
          eyebrow="Loved by clients"
          title={
            <>
              Words from women who <span className="italic text-gradient-rose">felt the magic</span>
            </>
          }
          description="Real reviews from brides, models and everyday clients across Dushanbe."
        />

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3 lg:mt-20">
          {testimonials.map((t, i) => (
            <Reveal key={t.id} delay={i * 0.1}>
              <figure className="relative flex h-full flex-col rounded-[1.75rem] border border-espresso/8 bg-cream-50 p-7 shadow-luxe-sm transition-all duration-500 ease-luxe hover:-translate-y-1 hover:shadow-luxe sm:p-8">
                <Quote className="h-9 w-9 text-rosegold-soft" />

                <div className="mt-4 flex items-center gap-0.5 text-rosegold">
                  {Array.from({ length: t.rating }).map((_, s) => (
                    <Star key={s} className="h-4 w-4" />
                  ))}
                </div>

                <blockquote className="mt-4 flex-1 font-display text-xl font-light italic leading-relaxed text-espresso">
                  “{t.quote}”
                </blockquote>

                <figcaption className="mt-7 flex items-center gap-3 border-t border-espresso/8 pt-5">
                  <span className="relative h-11 w-11 overflow-hidden rounded-full ring-1 ring-rosegold/20">
                    <Image src={t.image} alt={t.name} fill sizes="44px" className="object-cover" />
                  </span>
                  <div>
                    <p className="text-[15px] font-medium text-espresso">{t.name}</p>
                    <p className="text-[12px] text-espresso-soft">{t.role}</p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
