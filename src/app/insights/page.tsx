import Link from "next/link";
import type { Metadata } from "next";
import { PageHero, Section } from "@/components/ui";
import { CtaBand, ToolCard } from "@/components/blocks";
import { Reveal } from "@/components/Reveal";
import { Newsletter } from "@/components/Newsletter";
import { posts, formatDate } from "@/content/posts";

export const metadata: Metadata = {
  title: "Insights",
  description: "Guides and notes from Celesta Advisory on fundraising, financial planning and running a business.",
};

export default function InsightsPage() {
  const [featured, ...rest] = posts;
  return (
    <>
      <PageHero
        eyebrow="Celesta insights"
        title={
          <>
            Notes on raising, running and <span className="accent-serif text-accent">growing.</span>
          </>
        }
        lead="Practical guides from our advisory team on fundraising, financial planning and building a business that lasts."
      />
      <Section className="pt-0 sm:pt-0">
        <Reveal>
          <Link
            href={`/insights/${featured.slug}`}
            className="group grid overflow-hidden rounded-2xl border border-line bg-surface/80 backdrop-blur-sm transition-colors hover:border-accent/40 lg:grid-cols-2"
          >
            <div className="relative min-h-[260px] overflow-hidden bg-[#1a0b1b]">
              <div className="absolute top-10 left-10 h-56 w-56 rounded-full bg-[#993b86] opacity-70 blur-3xl" aria-hidden="true" />
              <div className="absolute right-6 bottom-6 h-44 w-44 rounded-full bg-[#531f55] blur-2xl" aria-hidden="true" />
              <p className="absolute bottom-8 left-8 text-[13px] tracking-[0.1em] text-white/70 uppercase">Featured guide</p>
            </div>
            <div className="flex flex-col justify-center p-8 sm:p-12">
              <div className="flex items-center gap-3 text-[13px] text-muted">
                <span className="rounded-full bg-accent-soft px-2.5 py-0.5 font-medium text-accent">{featured.category}</span>
                <span>{formatDate(featured.date)}</span>
                <span>· {featured.readTime}</span>
              </div>
              <h2 className="mt-5 text-[30px] leading-tight font-medium tracking-[-0.03em] group-hover:text-accent">{featured.title}</h2>
              <p className="mt-3 text-[16px] leading-relaxed text-muted">{featured.excerpt}</p>
            </div>
          </Link>
        </Reveal>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {rest.map((p, i) => (
            <Reveal key={p.slug} delay={i * 60}>
              <Link href={`/insights/${p.slug}`} className="group flex h-full flex-col rounded-2xl border border-line bg-surface/80 p-8 backdrop-blur-sm transition-colors hover:border-accent/40">
                <div className="flex items-center gap-3 text-[13px] text-muted">
                  <span className="rounded-full bg-accent-soft px-2.5 py-0.5 font-medium text-accent">{p.category}</span>
                  <span>{formatDate(p.date)}</span>
                </div>
                <h2 className="mt-5 text-[23px] leading-snug font-medium tracking-[-0.02em] group-hover:text-accent">{p.title}</h2>
                <p className="mt-3 flex-1 text-[15.5px] leading-relaxed text-muted">{p.excerpt}</p>
                <p className="mt-6 text-[13px] text-muted">{p.readTime}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>
      <Section>
        <Newsletter />
      </Section>
      <Section className="pt-0 sm:pt-0">
        <p className="text-[13px] tracking-[0.1em] text-muted uppercase">Put it into practice</p>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          <ToolCard slug="pl-calculator" />
          <ToolCard slug="valuation-calculator" />
          <ToolCard slug="cash-flow-forecaster" />
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
