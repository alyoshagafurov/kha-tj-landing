"use client";

const credibility = [
  "Bridal Artistry",
  "Editorial & Campaign",
  "Premium Formulas",
  "On-Location Service",
  "Featured in Local Press",
  "8 Years Experience",
  "320+ Brides",
  "Five-Star Rated",
];

/** Infinite, gradient-masked marquee of trust phrases. */
export function LogoMarquee() {
  return (
    <section className="relative border-y border-espresso/8 bg-cream-50 py-6">
      <div className="mask-fade-x flex overflow-hidden">
        <div className="flex shrink-0 animate-marquee items-center gap-12 pr-12">
          {credibility.concat(credibility).map((item, i) => (
            <div key={i} className="flex items-center gap-12">
              <span className="whitespace-nowrap font-display text-xl font-light italic tracking-wide text-espresso-soft/70">
                {item}
              </span>
              <span className="h-1 w-1 rounded-full bg-rosegold/60" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
