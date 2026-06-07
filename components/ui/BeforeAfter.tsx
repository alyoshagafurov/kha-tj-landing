"use client";

import Image from "next/image";
import { useRef, useState, useCallback } from "react";

type BeforeAfterProps = {
  before: string;
  after: string;
  beforeLabel?: string;
  afterLabel?: string;
};

/** Draggable before/after reveal slider. */
export function BeforeAfter({
  before,
  after,
  beforeLabel = "Before",
  afterLabel = "After",
}: BeforeAfterProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(52);
  const dragging = useRef(false);

  const update = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(2, Math.min(98, pct)));
  }, []);

  return (
    <div
      ref={containerRef}
      className="group relative aspect-[4/5] w-full select-none overflow-hidden rounded-[1.75rem] shadow-card ring-1 ring-white/50"
      onMouseMove={(e) => dragging.current && update(e.clientX)}
      onMouseDown={(e) => {
        dragging.current = true;
        update(e.clientX);
      }}
      onMouseUp={() => (dragging.current = false)}
      onMouseLeave={() => (dragging.current = false)}
      onTouchMove={(e) => update(e.touches[0].clientX)}
    >
      {/* After (base) */}
      <Image
        src={after}
        alt={afterLabel}
        fill
        sizes="(max-width: 768px) 100vw, 480px"
        className="object-cover"
      />
      <span className="absolute right-4 top-4 rounded-full bg-espresso/70 px-3 py-1 text-[10px] font-medium uppercase tracking-luxe text-cream-50 backdrop-blur">
        {afterLabel}
      </span>

      {/* Before (clipped) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      >
        <Image
          src={before}
          alt={beforeLabel}
          fill
          sizes="(max-width: 768px) 100vw, 480px"
          className="object-cover grayscale-[0.15]"
        />
        <span className="absolute left-4 top-4 rounded-full bg-cream-50/80 px-3 py-1 text-[10px] font-medium uppercase tracking-luxe text-espresso backdrop-blur">
          {beforeLabel}
        </span>
      </div>

      {/* Handle */}
      <div
        className="absolute inset-y-0 z-10 w-px bg-cream-50/90 shadow-[0_0_20px_rgba(255,255,255,0.6)]"
        style={{ left: `${pos}%` }}
      >
        <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-cream-50 shadow-luxe ring-1 ring-rosegold/30 transition-transform duration-300 group-hover:scale-105">
          <svg viewBox="0 0 24 24" className="h-5 w-5 text-rosegold" fill="none" stroke="currentColor" strokeWidth={1.6}>
            <path d="m9 6-4 6 4 6M15 6l4 6-4 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </div>
  );
}
