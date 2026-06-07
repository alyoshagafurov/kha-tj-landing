"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";
import { Check, Sparkle } from "@/components/ui/icons";
import { services } from "@/lib/data";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const occasions = services.map((s) => s.title);

const assurances = [
  "Personal confirmation, usually within the hour",
  "Limited 2026 season dates",
  "Free rescheduling up to 48h before",
];

export function Booking() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: occasions[0],
    date: "",
    note: "",
  });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  const set = (key: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const fieldBase =
    "w-full rounded-xl border border-espresso/12 bg-cream-50 px-4 py-3.5 text-[15px] text-espresso placeholder:text-espresso-soft/50 outline-none transition-all duration-300 focus:border-rosegold focus:ring-2 focus:ring-rosegold/15";

  return (
    <section
      id="book"
      className="relative overflow-hidden bg-cream-radial py-20 lg:py-28"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute -left-20 top-1/3 h-[360px] w-[360px] rounded-full bg-blush/30 blur-[130px]" />
        <div className="absolute -right-16 bottom-10 h-[320px] w-[320px] rounded-full bg-rosegold-soft/30 blur-[130px]" />
      </div>

      <div className="container-luxe relative grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Persuasive column */}
        <div className="lg:col-span-5">
          <Reveal>
            <span className="eyebrow">Reserve your date</span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="heading-display mt-5 text-4xl sm:text-5xl lg:text-[3.4rem]">
              Let&apos;s create your
              <br />
              <span className="italic text-gradient-rose">unforgettable look</span>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 max-w-md text-base leading-relaxed text-espresso-soft text-pretty">
              Tell us about your occasion and we&apos;ll confirm your appointment
              personally — usually within the hour. Dates for the 2026 season are
              limited.
            </p>
          </Reveal>

          {/* Reassurances */}
          <ul className="mt-9 space-y-4">
            {assurances.map((a, i) => (
              <Reveal key={a} delay={0.2 + i * 0.08} as="li" className="flex items-center gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-rose-gradient text-cream-50 shadow-luxe-sm">
                  <Check className="h-4 w-4" />
                </span>
                <span className="text-[15px] text-espresso">{a}</span>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={0.46}>
            <p className="mt-8 flex items-center gap-2 text-[13px] text-espresso-soft">
              <Sparkle className="h-4 w-4 text-rosegold" />
              {site.bookingHours} · {site.location}
            </p>
          </Reveal>
        </div>

        {/* Form card */}
        <div className="lg:col-span-6 lg:col-start-7">
          <Reveal from="left">
            <div className="relative rounded-[2rem] border border-white/60 bg-white/70 p-6 shadow-luxe backdrop-blur-xl sm:p-9">
              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center py-12 text-center"
                >
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-rose-gradient text-cream-50 shadow-luxe">
                    <Check className="h-8 w-8" />
                  </span>
                  <h3 className="mt-6 font-display text-3xl font-light text-espresso">
                    Thank you, {form.name || "beautiful"}!
                  </h3>
                  <p className="mt-3 max-w-xs text-[15px] text-espresso-soft">
                    Your booking request has been received. We&apos;ll confirm your
                    appointment personally and reserve your date.
                  </p>
                  <button
                    onClick={() => setSent(false)}
                    className="mt-6 text-[13px] font-medium text-rosegold underline-offset-4 hover:underline"
                  >
                    Send another request
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-2 block text-[12px] font-medium uppercase tracking-wide text-espresso-soft">
                        Full name
                      </span>
                      <input
                        required
                        value={form.name}
                        onChange={set("name")}
                        placeholder="Your name"
                        className={fieldBase}
                      />
                    </label>
                    <label className="block">
                      <span className="mb-2 block text-[12px] font-medium uppercase tracking-wide text-espresso-soft">
                        Phone
                      </span>
                      <input
                        required
                        type="tel"
                        value={form.phone}
                        onChange={set("phone")}
                        placeholder="+992 ..."
                        className={fieldBase}
                      />
                    </label>
                  </div>

                  <div>
                    <span className="mb-2 block text-[12px] font-medium uppercase tracking-wide text-espresso-soft">
                      Service
                    </span>
                    <div className="grid grid-cols-2 gap-2.5">
                      {occasions.map((o) => (
                        <button
                          key={o}
                          type="button"
                          onClick={() => setForm((f) => ({ ...f, service: o }))}
                          className={cn(
                            "rounded-xl border px-3 py-3 text-[13px] font-medium transition-all duration-300",
                            form.service === o
                              ? "border-rosegold bg-rose-gradient text-cream-50 shadow-luxe-sm"
                              : "border-espresso/12 bg-cream-50 text-espresso hover:border-rosegold/40",
                          )}
                        >
                          {o}
                        </button>
                      ))}
                    </div>
                  </div>

                  <label className="block">
                    <span className="mb-2 block text-[12px] font-medium uppercase tracking-wide text-espresso-soft">
                      Preferred date
                    </span>
                    <input
                      type="date"
                      value={form.date}
                      onChange={set("date")}
                      className={fieldBase}
                    />
                  </label>

                  <label className="block">
                    <span className="mb-2 block text-[12px] font-medium uppercase tracking-wide text-espresso-soft">
                      Anything we should know? <span className="text-espresso-soft/50">(optional)</span>
                    </span>
                    <textarea
                      value={form.note}
                      onChange={set("note")}
                      rows={3}
                      placeholder="Occasion, inspiration, location..."
                      className={cn(fieldBase, "resize-none")}
                    />
                  </label>

                  <button type="submit" className="btn-primary group w-full">
                    <span>Send Booking Request</span>
                    <span className="text-cream-200/70">· Записаться</span>
                  </button>

                  <p className="text-center text-[12px] text-espresso-soft/70">
                    We&apos;ll get back to you personally to confirm. No spam, ever.
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
