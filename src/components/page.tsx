/* Shared building blocks for the inner pages, matching the home page's rhythm (1120px, 96px sections). */
import Link from "next/link";
import type { ReactNode } from "react";
import { Eyebrow } from "./ui";
import { FadeUp } from "./motion";
import { Icon } from "./Icon";
import { site } from "@/lib/site";

export function Block({ id, children, className = "", wide = false }: { id?: string; children: ReactNode; className?: string; wide?: boolean }) {
  return (
    <section id={id} className={`relative px-5 py-20 sm:px-10 sm:py-24 ${className}`}>
      <div className={`mx-auto w-full ${wide ? "max-w-[1240px]" : "max-w-[1120px]"}`}>{children}</div>
    </section>
  );
}

export function Head({ eyebrow, title, lead, center, className = "" }: { eyebrow?: string; title: ReactNode; lead?: ReactNode; center?: boolean; className?: string }) {
  return (
    <div className={`${center ? "mx-auto text-center" : ""} max-w-[650px] ${className}`}>
      {eyebrow && (
        <FadeUp delay={0.1}>
          <Eyebrow>{eyebrow}</Eyebrow>
        </FadeUp>
      )}
      <FadeUp delay={0.25}>
        <h2 className="mt-5 text-[34px] leading-[1.06] font-medium tracking-[-0.04em] text-balance sm:text-[48px]">{title}</h2>
      </FadeUp>
      {lead && (
        <FadeUp delay={0.35}>
          <p className="mt-4 text-[16.5px] leading-relaxed text-muted">{lead}</p>
        </FadeUp>
      )}
    </div>
  );
}

export function Crumbs({ items, light = false }: { items: { label: string; href?: string }[]; light?: boolean }) {
  return (
    <nav aria-label="Breadcrumb" className={`flex flex-wrap items-center gap-2 text-[13px] ${light ? "text-white/70" : "text-muted"}`}>
      <Link href="/" className={light ? "hover:text-white" : "hover:text-fg"}>
        Home
      </Link>
      {items.map((it) => (
        <span key={it.label} className="flex items-center gap-2">
          <span aria-hidden="true">/</span>
          {it.href ? (
            <Link href={it.href} className={light ? "hover:text-white" : "hover:text-fg"}>
              {it.label}
            </Link>
          ) : (
            <span className={light ? "text-white" : "text-fg"}>{it.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

export function LandscapeCta({
  title = (
    <>
      Your next big move starts with a <span className="accent-serif">conversation.</span>
    </>
  ),
  lead = "Book a free 30-minute call. You’ll leave with a clear next step, whether or not we work together.",
  image = "/images/hero-dusk.jpg",
  position = "50% 55%",
}: {
  title?: ReactNode;
  lead?: string;
  image?: string;
  position?: string;
}) {
  return (
    <section className="px-5 pt-6 pb-24 sm:px-10">
      <FadeUp delay={0.1}>
        <div className="relative mx-auto max-w-[1120px] overflow-hidden rounded-2xl px-7 py-20 text-white sm:px-14 sm:py-24">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: position }} loading="lazy" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/25 to-transparent" />
          <div className="relative max-w-[560px]">
            <h2 className="text-[36px] leading-[1.05] font-medium tracking-[-0.04em] sm:text-[52px]">{title}</h2>
            <p className="mt-5 text-[17px] text-white/75">{lead}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={site.calendly} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-[15px] font-medium text-[#241025] transition-transform hover:-translate-y-0.5">
                Book a free consultation <Icon name="arrow" className="h-4 w-4" strokeWidth={2} />
              </a>
              <Link href="/contact" className="inline-flex items-center rounded-xl border border-white/30 px-5 py-3 text-[15px] font-medium hover:bg-white/10">
                Send a message
              </Link>
            </div>
          </div>
        </div>
      </FadeUp>
    </section>
  );
}

export function GlassPill({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[13px] text-white/90 backdrop-blur-md ${className}`}>
      {children}
    </span>
  );
}

export function Img({ src, className = "", position = "50% 50%", alt = "" }: { src: string; className?: string; position?: string; alt?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} aria-hidden={alt ? undefined : true} loading="lazy" className={`h-full w-full object-cover ${className}`} style={{ objectPosition: position }} />;
}
