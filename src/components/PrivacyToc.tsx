"use client";

import { motion } from "motion/react";
import { useEffect, useState } from "react";

/* Sticky table of contents; a pill slides to the section you're reading. */
export function PrivacyToc({ items }: { items: string[] }) {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const els = items.map((_, i) => document.getElementById(`s${i}`)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setActive(els.indexOf(vis[0].target as HTMLElement));
      },
      { rootMargin: "-20% 0px -60% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [items]);
  return (
    <nav aria-label="On this page" className="hidden lg:block">
      <ul className="sticky top-28 space-y-1">
        {items.map((h, i) => (
          <li key={h}>
            <a href={`#s${i}`} className={`relative block rounded-xl px-4 py-2 text-[14px] transition-colors ${active === i ? "text-fg" : "text-muted hover:text-fg"}`}>
              {active === i && <motion.span layoutId="toc" className="absolute inset-0 rounded-xl border border-line bg-surface" transition={{ type: "spring", bounce: 0.2, duration: 0.5 }} />}
              <span className="relative flex gap-3">
                <span className="text-muted tnum">{String(i + 1).padStart(2, "0")}</span>
                {h}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
