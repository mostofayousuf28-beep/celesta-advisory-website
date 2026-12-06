import Link from "next/link";
import type { Metadata } from "next";
import { PageHero, Section } from "@/components/ui";
import { CtaBand, TestimonialsBlock, TrianglePattern } from "@/components/blocks";
import { Reveal } from "@/components/Reveal";
import { Icon } from "@/components/Icon";
import { caseStudies } from "@/content/caseStudies";

export const metadata: Metadata = {
  title: "Case Studies",
  description: "How Celesta helped Tipsoi, FitMate and LazyChat become investor-ready and raise capital.",
};

export default function CaseStudiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Case studies"
        title={
          <>
            Real founders. Real <span className="accent-serif text-accent">backing.</span>
          </>
        }
        lead="How we've helped companies sharpen their story, build investor-grade materials and raise, from US angels to Accelerating Asia."
      />
      <Section className="pt-0 sm:pt-0">
        <div className="space-y-5">
          {caseStudies.map((c, i) => (
            <Reveal key={c.slug} delay={i * 60}>
              <Link
                href={`/case-studies/${c.slug}`}
                className="group grid overflow-hidden rounded-2xl border border-line bg-surface/80 backdrop-blur-sm transition-all duration-300 hover:border-accent/40 lg:grid-cols-[0.85fr_1.15fr]"
              >
                <div className="relative min-h-[260px] overflow-hidden bg-[#1a0b1b] p-8 text-white sm:p-10">
                  <TrianglePattern className="absolute inset-0 h-full w-full opacity-[0.1]" />
                  <div className="absolute -right-16 -bottom-20 h-72 w-72 rounded-full bg-[#993b86] opacity-60 blur-3xl transition-transform duration-700 group-hover:scale-110" aria-hidden="true" />
                  <p className="relative text-[14px] text-white/70">{c.client}</p>
                  <p className="relative mt-10 text-[72px] leading-none font-medium tracking-[-0.05em] tnum">{c.headline.value}</p>
                  <p className="relative mt-3 max-w-[260px] text-[15px] text-white/75">{c.headline.label}</p>
                </div>
                <div className="flex flex-col p-8 sm:p-10">
                  <div className="flex flex-wrap gap-2 text-[12.5px]">
                    <span className="rounded-full bg-accent-soft px-3 py-1 font-medium text-accent">{c.service}</span>
                    <span className="rounded-full border border-line px-3 py-1 text-muted">{c.duration}</span>
                  </div>
                  <h2 className="mt-6 text-[28px] leading-snug font-medium tracking-[-0.03em]">{c.title}</h2>
                  <p className="mt-3 text-[16px] leading-relaxed text-muted">{c.summary}</p>
                  <p className="mt-4 text-[13.5px] text-muted">{c.sector}</p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-8 text-[15px] font-medium text-accent">
                    Read the full story <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" strokeWidth={2} />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>
      <TestimonialsBlock />
      <CtaBand title={<>Want to be the next <span className="accent-serif">success story?</span></>} />
    </>
  );
}
