"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import type { Post } from "@/content/posts";

const imgs: [string, string][] = [
  ["/images/panel-dusk.jpg", "50% 50%"],
  ["/images/portrait-dusk.jpg", "50% 35%"],
  ["/images/hero-dusk.jpg", "65% 55%"],
];

const fmt = (iso: string) => new Date(iso + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

export function InsightsGrid({ posts }: { posts: Post[] }) {
  const cats = ["All", ...Array.from(new Set(posts.map((p) => p.category)))];
  const [cat, setCat] = useState("All");
  const shown = posts.filter((p) => cat === "All" || p.category === cat);
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-[22px] font-medium tracking-[-0.02em]">More from the field</h2>
        <div role="tablist" aria-label="Filter by category" className="flex gap-1 rounded-full border border-line bg-surface/70 p-1 backdrop-blur">
          {cats.map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={cat === c}
              onClick={() => setCat(c)}
              className={`relative rounded-full px-4 py-1.5 text-[13.5px] transition-colors ${cat === c ? "text-on-accent" : "text-muted hover:text-fg"}`}
            >
              {cat === c && <motion.span layoutId="cat-pill" className="absolute inset-0 rounded-full bg-accent" transition={{ type: "spring", bounce: 0.25, duration: 0.6 }} />}
              <span className="relative">{c}</span>
            </button>
          ))}
        </div>
      </div>
      <motion.div layout className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {shown.map((p) => {
            const k = posts.indexOf(p) % imgs.length;
            return (
              <motion.div
                key={p.slug}
                layout
                initial={{ opacity: 0, scale: 0.9, filter: "blur(6px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 0.9, filter: "blur(6px)" }}
                transition={{ type: "spring", bounce: 0.2, duration: 0.7 }}
              >
                <Link href={`/insights/${p.slug}`} className="group block h-full rounded-2xl border border-line bg-surface/80 p-2.5 backdrop-blur-sm">
                  <div className="relative h-[220px] overflow-hidden rounded-[12px]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={imgs[k][0]} alt="" aria-hidden="true" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" style={{ objectPosition: imgs[k][1] }} />
                    <span className="absolute top-3 left-3 rounded-full border border-white/20 bg-black/25 px-2.5 py-1 text-[11.5px] text-white backdrop-blur">{p.category}</span>
                  </div>
                  <div className="px-2.5 pt-4 pb-3">
                    <p className="text-[12.5px] text-muted">
                      {fmt(p.date)} · {p.readTime}
                    </p>
                    <h3 className="mt-2 text-[19px] leading-snug font-medium tracking-[-0.02em] transition-colors group-hover:text-accent">{p.title}</h3>
                    <p className="mt-2 line-clamp-2 text-[14px] leading-relaxed text-muted">{p.excerpt}</p>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
