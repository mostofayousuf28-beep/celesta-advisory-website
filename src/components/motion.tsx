"use client";

/**
 * Motion primitives that mirror the Nouva Framer template's effects:
 * - WordsReveal: per-word blur-in for the hero title (opacity 0, y 5px, blur 3px, 0.8s, 0.02s stagger)
 * - FadeUp: section appear (y 32 → 0, spring 1.2s, bounce 0.2, staggered delays)
 * - MountFade: hero subtitle / button / indicator on load (y 12, spring 1.2s, bounce 0.1)
 * - SlideIn: comparison card entering from the right (x 128)
 * - HeroBackdrop: landscape scales in from 1.2, parallaxes and fades to 50% as you scroll on
 * - StackedCards: sticky feature cards that scale to 0.9 as the next card covers them
 */

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { Children, useRef, type ReactNode } from "react";

const ease = [0.6, 0, 0.4, 1] as const;

export function WordsReveal({ text, className = "", accent }: { text: string; className?: string; accent?: string }) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  const all = accent ? [...words, ...accent.split(" ")] : words;
  return (
    <span className={className} aria-label={accent ? `${text} ${accent}` : text}>
      {all.map((w, i) => {
        const isAccent = accent && i >= words.length;
        return (
          <motion.span
            key={i}
            aria-hidden="true"
            className={`inline-block ${isAccent ? "accent-serif" : ""}`}
            initial={reduce ? false : { opacity: 0, y: 5, filter: "blur(3px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.8, ease, delay: 0.1 + i * 0.05 }}
          >
            {w}
            {i < all.length - 1 && " "}
          </motion.span>
        );
      })}
    </span>
  );
}

export function MountFade({ children, delay = 0.4, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", duration: 1.2, bounce: 0.1, delay }}
    >
      {children}
    </motion.div>
  );
}

export function FadeUp({
  children,
  delay = 0.2,
  y = 32,
  className = "",
  as = "div",
  amount = 0.35,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "li" | "section";
  amount?: number;
}) {
  const reduce = useReducedMotion();
  const Comp = as === "li" ? motion.li : as === "section" ? motion.section : motion.div;
  return (
    <Comp
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ type: "spring", duration: 1.2, bounce: 0.2, delay }}
    >
      {children}
    </Comp>
  );
}

export function SlideIn({ children, className = "", delay = 0.2 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, x: 128 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ type: "spring", duration: 1.2, bounce: 0.2, delay }}
    >
      {children}
    </motion.div>
  );
}

export function HeroBackdrop({ src, alt }: { src: string; alt: string }) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 900], [0, reduce ? 0 : 360]);
  const opacity = useTransform(scrollY, [0, 700], [1, 0.5]);
  return (
    <motion.div className="absolute inset-0 overflow-hidden" style={{ y, opacity }}>
      <motion.img
        src={src}
        alt={alt}
        className="h-full w-full object-cover object-[50%_60%]"
        initial={reduce ? false : { opacity: 0, scale: 1.2 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", duration: 2.4, bounce: 0.1 }}
        fetchPriority="high"
      />
    </motion.div>
  );
}

function StackItem({ children, index, total, progress }: { children: ReactNode; index: number; total: number; progress: MotionValue<number> }) {
  const start = index / total;
  const end = (index + 1) / total;
  const scale = useTransform(progress, [start, end], [1, index === total - 1 ? 1 : 0.9]);
  return (
    <div className="sticky" style={{ top: `${96 + index * 16}px`, marginBottom: index === total - 1 ? 0 : "18vh" }}>
      <motion.div style={{ scale, transformOrigin: "50% 0%" }}>{children}</motion.div>
    </div>
  );
}

export function StackedCards({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 96px", "end end"] });
  const items = Children.toArray(children);
  return (
    <div ref={ref} className="relative">
      {items.map((child, i) => (
        <StackItem key={i} index={i} total={items.length} progress={scrollYProgress}>
          {child}
        </StackItem>
      ))}
    </div>
  );
}
