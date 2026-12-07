"use client";

/**
 * Page-specific signature transitions. Every inner page gets at least one effect the home page doesn't use,
 * so the site shares a theme without repeating itself.
 *
 * CharsUp         – heading letters rise out of a mask (About)
 * MaskReveal      – image wipes open from one edge while it settles from 1.15 scale (About, Insights)
 * CircleReveal    – image opens as an expanding circle (Service detail)
 * RingDraw        – glowing SVG ring draws itself (Services hub)
 * ScrollHighlight – paragraph words light up as you scroll past (About, Services)
 * ScrollLine      – progress line that fills with scroll (About timeline, Case study)
 * ParallaxImg     – image drifts inside its frame while you scroll (Services blocks)
 * HorizontalScroll– pinned row that scrolls sideways (Case studies)
 * TiltCard        – 3D tilt following the cursor (Services engagement cards)
 * Spotlight       – cursor-following glow on a card (Tools)
 * RotatingWord    – word that cycles with a vertical slide (Contact)
 * ReadingProgress – top reading bar (Insight post)
 * StickySteps     – sticky visual that changes as each step scrolls in (Service detail)
 * FlipIn          – card flips up on its X axis (Service problems)
 * BigNumber       – giant number that shrinks and fades as you scroll (Case study)
 */

import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { Children, useEffect, useRef, useState, type ReactNode } from "react";

const ease = [0.65, 0, 0.35, 1] as const;

/* ───────── CharsUp ───────── */
export function CharsUp({ text, className = "", delay = 0.1, accent }: { text: string; className?: string; delay?: number; accent?: string }) {
  const reduce = useReducedMotion();
  const words = text.split(" ").map((w) => ({ w, a: false }));
  if (accent) words.push(...accent.split(" ").map((w) => ({ w, a: true })));
  let n = 0;
  return (
    <span className={className} aria-label={accent ? `${text} ${accent}` : text}>
      {words.map(({ w, a }, wi) => (
        <span key={wi} aria-hidden="true" className={`inline-block overflow-hidden pb-[0.12em] align-bottom ${a ? "accent-serif" : ""}`}>
          {w.split("").map((ch, ci) => {
            const i = n++;
            return (
              <motion.span
                key={ci}
                className="inline-block"
                initial={reduce ? false : { y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.9, ease, delay: delay + i * 0.022 }}
              >
                {ch}
              </motion.span>
            );
          })}
          {wi < words.length - 1 && <span className="inline-block">&nbsp;</span>}
        </span>
      ))}
    </span>
  );
}

/* ───────── MaskReveal ───────── */
export function MaskReveal({
  children,
  className = "",
  from = "bottom",
  delay = 0.1,
  onMount = false,
}: {
  children: ReactNode;
  className?: string;
  from?: "bottom" | "left" | "right" | "top";
  delay?: number;
  onMount?: boolean;
}) {
  const reduce = useReducedMotion();
  const hidden = { bottom: "inset(100% 0% 0% 0%)", top: "inset(0% 0% 100% 0%)", left: "inset(0% 100% 0% 0%)", right: "inset(0% 0% 0% 100%)" }[from];
  // The trigger lives on an unclipped wrapper: a fully clipped element can't reliably report that it's in view.
  return (
    <motion.div
      className={className}
      initial={reduce ? false : "hidden"}
      {...(onMount ? { animate: "show" } : { whileInView: "show", viewport: { once: true, amount: 0.2 } })}
    >
      <motion.div
        className="h-full w-full overflow-hidden rounded-[inherit]"
        variants={{ hidden: { clipPath: hidden }, show: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 1.3, ease, delay } } }}
      >
        <motion.div className="h-full w-full" variants={{ hidden: { scale: 1.15 }, show: { scale: 1, transition: { duration: 1.8, ease, delay } } }}>
          {children}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

/* ───────── CircleReveal ───────── */
export function CircleReveal({ children, className = "", delay = 0.15 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { clipPath: "circle(0% at 70% 55%)" }}
      animate={{ clipPath: "circle(150% at 70% 55%)" }}
      transition={{ duration: 1.8, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

/* ───────── RingDraw ───────── */
export function RingDraw({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();
  return (
    <svg viewBox="0 0 400 400" className={className} aria-hidden="true">
      <defs>
        <filter id="ringglow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="6" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <motion.circle
        cx="200"
        cy="200"
        r="170"
        fill="none"
        stroke="#fbe9f7"
        strokeWidth="5"
        strokeLinecap="round"
        filter="url(#ringglow)"
        initial={reduce ? false : { pathLength: 0, rotate: -90, opacity: 0 }}
        animate={{ pathLength: 1, rotate: 270, opacity: 1 }}
        transition={{ duration: 2.6, ease, delay: 0.3 }}
        style={{ transformOrigin: "200px 200px" }}
      />
    </svg>
  );
}

/* ───────── ScrollHighlight ───────── */
function HWord({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return (
    <motion.span style={{ opacity }} className="inline">
      {children}{" "}
    </motion.span>
  );
}

export function ScrollHighlight({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const words = text.split(" ");
  if (reduce) return <p className={className}>{text}</p>;
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <HWord key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
          {w}
        </HWord>
      ))}
    </p>
  );
}

/* ───────── ScrollLine ───────── */
export function ScrollLine({ className = "", vertical = false }: { className?: string; vertical?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: vertical ? ["start 70%", "end 60%"] : ["start 90%", "end 50%"] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <div ref={ref} className={`relative overflow-hidden bg-line ${className}`}>
      <motion.div
        className="absolute inset-0 bg-accent"
        style={vertical ? { scaleY: p, transformOrigin: "50% 0%" } : { scaleX: p, transformOrigin: "0% 50%" }}
      />
    </div>
  );
}

/* ───────── ParallaxImg ───────── */
export function ParallaxImg({ src, alt = "", className = "", position = "50% 50%", children }: { src: string; alt?: string; className?: string; position?: string; children?: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-9%", "9%"]);
  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        aria-hidden={alt ? undefined : true}
        loading="lazy"
        className="absolute inset-x-0 -top-[10%] h-[120%] w-full object-cover"
        style={{ y, objectPosition: position }}
      />
      {children}
    </div>
  );
}

/* ───────── HorizontalScroll ───────── */
export function HorizontalScroll({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -dist]);
  useEffect(() => {
    const measure = () => {
      if (!track.current) return;
      setDist(Math.max(0, track.current.scrollWidth - window.innerWidth + 48));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);
  if (reduce)
    return (
      <div className={`flex gap-5 overflow-x-auto px-5 pb-4 ${className}`}>
        {children}
      </div>
    );
  return (
    <div ref={ref} style={{ height: `calc(100vh + ${dist}px)` }} className="relative">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <motion.div ref={track} style={{ x }} className={`flex gap-5 pl-5 sm:pl-[max(2.5rem,calc((100vw-1120px)/2))] ${className}`}>
          {children}
        </motion.div>
      </div>
    </div>
  );
}

/* ───────── TiltCard ───────── */
export function TiltCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 180, damping: 18 });
  const sry = useSpring(ry, { stiffness: 180, damping: 18 });
  const reduce = useReducedMotion();
  return (
    <div style={{ perspective: 1000 }} className="h-full">
      <motion.div
        className={`h-full ${className}`}
        style={{ rotateX: srx, rotateY: sry, transformStyle: "preserve-3d" }}
        onMouseMove={(e) => {
          if (reduce) return;
          const r = e.currentTarget.getBoundingClientRect();
          ry.set(((e.clientX - r.left) / r.width - 0.5) * 10);
          rx.set(-((e.clientY - r.top) / r.height - 0.5) * 10);
        }}
        onMouseLeave={() => {
          rx.set(0);
          ry.set(0);
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/* ───────── Spotlight ───────── */
export function Spotlight({ children, className = "" }: { children: ReactNode; className?: string }) {
  const mx = useMotionValue(-300);
  const my = useMotionValue(-300);
  const bg = useMotionTemplate`radial-gradient(320px circle at ${mx}px ${my}px, var(--glow-1), transparent 70%)`;
  return (
    <div
      className={`group relative overflow-hidden ${className}`}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set(e.clientX - r.left);
        my.set(e.clientY - r.top);
      }}
      onMouseLeave={() => {
        mx.set(-300);
        my.set(-300);
      }}
    >
      <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-40" style={{ background: bg }} />
      <div className="relative h-full">{children}</div>
    </div>
  );
}

/* ───────── RotatingWord ───────── */
export function RotatingWord({ words, className = "", interval = 2200 }: { words: string[]; className?: string; interval?: number }) {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setI((v) => (v + 1) % words.length), interval);
    return () => clearInterval(t);
  }, [words.length, interval, reduce]);
  return (
    <span className={`relative inline-grid overflow-hidden pb-[0.1em] align-bottom ${className}`}>
      <span className="invisible col-start-1 row-start-1" aria-hidden="true">
        {words.reduce((a, b) => (a.length > b.length ? a : b))}
      </span>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={words[i]}
          className="col-start-1 row-start-1"
          initial={{ y: "100%", opacity: 0, filter: "blur(6px)" }}
          animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
          exit={{ y: "-100%", opacity: 0, filter: "blur(6px)" }}
          transition={{ duration: 0.7, ease }}
        >
          {words[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/* ───────── ReadingProgress ───────── */
export function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });
  return <motion.div aria-hidden="true" className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-accent" style={{ scaleX }} />;
}

/* ───────── StickySteps ───────── */
export function StickySteps({
  steps,
  visuals,
}: {
  steps: { title: string; body: string; points?: string[] }[];
  visuals: ReactNode[];
}) {
  const [active, setActive] = useState(0);
  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
      <div className="hidden lg:block">
        <div className="sticky top-28 h-[min(560px,calc(100vh-9rem))] overflow-hidden rounded-2xl">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={active}
              className="absolute inset-0"
              initial={{ opacity: 0, scale: 1.08, filter: "blur(8px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 0.96, filter: "blur(8px)" }}
              transition={{ duration: 0.8, ease }}
            >
              {visuals[active % visuals.length]}
            </motion.div>
          </AnimatePresence>
          <div className="absolute top-4 right-4 flex gap-1.5">
            {steps.map((_, i) => (
              <span key={i} className={`h-1.5 rounded-full bg-white transition-all duration-500 ${i === active ? "w-6 opacity-100" : "w-1.5 opacity-50"}`} />
            ))}
          </div>
        </div>
      </div>
      <ol className="space-y-6 lg:space-y-0">
        {steps.map((s, i) => (
          <motion.li
            key={s.title}
            onViewportEnter={() => setActive(i)}
            viewport={{ amount: 0.6, margin: "-20% 0px -30% 0px" }}
            className="flex min-h-0 flex-col justify-center lg:min-h-[62vh]"
          >
            <div className={`rounded-2xl border p-7 transition-all duration-500 ${active === i ? "border-accent/40 bg-surface shadow-[0_30px_70px_-45px_var(--accent)]" : "border-line bg-surface/60 lg:opacity-50"}`}>
              <p className="font-serif text-[40px] leading-none italic text-accent">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-4 text-[24px] font-medium tracking-[-0.025em]">{s.title}</h3>
              <p className="mt-2 text-[15.5px] leading-relaxed text-muted">{s.body}</p>
              {s.points && (
                <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                  {s.points.map((p) => (
                    <li key={p} className="flex gap-2 text-[14px]">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2.4" strokeLinecap="round" className="mt-0.5 shrink-0" aria-hidden="true">
                        <path d="M5 12.5l4.5 4.5L19 7.5" />
                      </svg>
                      {p}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}

/* ───────── FlipIn ───────── */
export function FlipIn({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <div style={{ perspective: 900 }} className={className}>
      <motion.div
        className="h-full"
        initial={reduce ? false : { rotateX: -75, opacity: 0, y: 30 }}
        whileInView={{ rotateX: 0, opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 1.1, ease, delay }}
        style={{ transformOrigin: "50% 100%" }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/* ───────── BigNumber ───────── */
export function BigNumber({ children, className = "" }: { children: ReactNode; className?: string }) {
  const { scrollY } = useScroll();
  const reduce = useReducedMotion();
  const scale = useTransform(scrollY, [0, 500], [1, reduce ? 1 : 0.7]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0.25]);
  return (
    <motion.div className={className} style={{ scale, opacity, transformOrigin: "0% 100%" }} initial={reduce ? false : { y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1.2, ease, delay: 0.2 }}>
      {children}
    </motion.div>
  );
}

/* ───────── Stagger (children pop one by one with scale) ───────── */
export function PopStagger({ children, className = "", itemClassName = "" }: { children: ReactNode; className?: string; itemClassName?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
    >
      {Children.toArray(children).map((c, i) => (
        <motion.div
          key={i}
          className={itemClassName}
          variants={{ hidden: { opacity: 0, scale: 0.92, y: 24 }, show: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", duration: 0.9, bounce: 0.25 } } }}
        >
          {c}
        </motion.div>
      ))}
    </motion.div>
  );
}

/* ───────── Wordmark rising letters (footer) ───────── */
export function WordmarkRise({ text, className = "" }: { text: string; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.p
      aria-label={text}
      className={`flex overflow-hidden ${className}`}
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06 } } }}
    >
      {text.split("").map((c, i) => (
        <motion.span key={i} aria-hidden="true" className="inline-block" variants={{ hidden: { y: "100%" }, show: { y: "0%", transition: { duration: 1, ease } } }}>
          {c}
        </motion.span>
      ))}
    </motion.p>
  );
}

/* ───────── RiseIn: a panel rises over the hero on load (Tool pages) ───────── */
export function RiseIn({ children, className = "", delay = 0.4 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { y: 140, opacity: 0, scale: 0.96 }}
      animate={{ y: 0, opacity: 1, scale: 1 }}
      transition={{ type: "spring", duration: 1.4, bounce: 0.15, delay }}
    >
      {children}
    </motion.div>
  );
}
