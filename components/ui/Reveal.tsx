"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Stagger delay in seconds */
  delay?: number;
  /** Direction the element travels from */
  from?: "up" | "down" | "left" | "right" | "none";
  /** Distance travelled in px */
  distance?: number;
  once?: boolean;
  as?: "div" | "section" | "li" | "span" | "article";
};

/**
 * Scroll-triggered reveal with a luxe easing curve.
 * Respects prefers-reduced-motion automatically.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  from = "up",
  distance = 28,
  once = true,
  as = "div",
}: RevealProps) {
  const reduce = useReducedMotion();

  const offset = {
    up: { y: distance },
    down: { y: -distance },
    left: { x: distance },
    right: { x: -distance },
    none: {},
  }[from];

  const variants: Variants = {
    hidden: { opacity: 0, ...(reduce ? {} : offset) },
    show: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: {
        duration: 0.9,
        delay,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  const MotionTag = motion[as];

  return (
    <MotionTag
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={{ once, margin: "-80px" }}
    >
      {children}
    </MotionTag>
  );
}
