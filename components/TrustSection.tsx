"use client";

import { Reveal } from "@/components/ui/Reveal";
import { Counter } from "@/components/ui/Counter";
import { BeforeAfter } from "@/components/ui/BeforeAfter";
import { Check } from "@/components/ui/icons";
import { stats } from "@/lib/data";

const promises = [
  "Skin-first, photo-true finish",
  "Long-wear that survives the whole day",
  "Premium, comfortable formulas only",
];

export function TrustSection() {
  return (
    <section className="relative overflow-hidden py-20 lg:py-28">
      <div className="container-luxe">
        {/* Stats band */}
        <Reveal>
          <div className="grid grid-cols-2 gap-y-10 rounded-[2rem] border border-espresso/8 bg-white/50 px-6 py-10 shadow-luxe-sm backdrop-blur-sm sm:px-10 lg:grid-cols-4">
            {stats.map((s, i) => (
              <div
                key={s.label}
                className={`flex flex-col items-center text-center ${
                  i !== stats.length - 1 ? "lg:border-r lg:border-espresso/8" : ""
                }`}
              >
                <p className="font-display text-4xl font-light text-espresso lg:text-5xl">
                  <Counter value={s.value} suffix={s.suffix} decimals={s.decimals ?? 0} />
                </p>
                <p className="mt-2 text-[12px] uppercase tracking-luxe text-espresso-soft">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Before / after experience */}
        <div className="mt-20 grid grid-cols-1 items-center gap-12 lg:mt-28 lg:grid-cols-2 lg:gap-16">
          <Reveal from="right" className="order-2 lg:order-1">
            <div className="mx-auto max-w-[440px]">
              <BeforeAfter
                before="https://images.unsplash.com/photo-1512257865840-d2c1a9d12b53?auto=format&fit=crop&w=900&q=80"
                after="https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=900&q=80"
              />
              <p className="mt-4 text-center text-[12px] uppercase tracking-luxe text-espresso-soft/70">
                Drag to reveal the transformation
              </p>
            </div>
          </Reveal>

          <div className="order-1 lg:order-2">
            <Reveal>
              <span className="eyebrow">The kha.tj difference</span>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="heading-display mt-5 text-4xl sm:text-5xl">
                Real results that
                <br />
                <span className="italic text-gradient-rose">speak for themselves</span>
              </h2>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-6 max-w-md text-base leading-relaxed text-espresso-soft text-pretty">
                We enhance — never mask. Every face is treated as its own canvas,
                with techniques refined over eight years and products chosen to love
                your skin. The result feels effortless, looks expensive, and lasts.
              </p>
            </Reveal>

            <ul className="mt-8 space-y-4">
              {promises.map((p, i) => (
                <Reveal key={p} delay={0.2 + i * 0.08} as="li" className="flex items-center gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-rose-gradient text-cream-50 shadow-luxe-sm">
                    <Check className="h-4 w-4" />
                  </span>
                  <span className="text-[15px] text-espresso">{p}</span>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
