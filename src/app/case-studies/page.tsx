import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { MountFade, WordsReveal } from "@/components/motion";
import { HorizontalScroll, MaskReveal } from "@/components/motion2";
import { Block, Crumbs, Head, Img, LandscapeCta } from "@/components/page";
import { caseStudies } from "@/content/caseStudies";
import { testimonials } from "@/content/company";

export const metadata: Metadata = {
  title: "Case Studies",
  description: "How Celesta Advisory helped Tipsoi, FitMate, LazyChat and others raise capital and grow.",
};

const imgs: [string, string][] = [
  ["/images/hero-dusk.jpg", "40% 60%"],
  ["/images/portrait-dusk.jpg", "50% 40%"],
  ["/images/panel-dusk.jpg", "60% 50%"],
];

export default function CaseStudiesPage() {
  return (
    <>
      {/* ───── HERO ───── */}
      <section className="px-5 pt-32 sm:px-10 sm:pt-40">
        <div className="mx-auto max-w-[1120px]">
          <MountFade delay={0.05}>
            <Crumbs items={[{ label: "Case Studies" }]} />
          </MountFade>
          <div className="mt-8 grid items-end gap-8 border-b border-line pb-12 lg:grid-cols-[1.4fr_1fr]">
            <h1 className="text-[48px] leading-[0.98] font-medium tracking-[-0.05em] sm:text-[88px]">
              <WordsReveal text="Proof, not" accent="promises." />
            </h1>
            <MountFade delay={0.5}>
              <p className="text-[16.5px] leading-relaxed text-muted">Real engagements, real numbers. How founders went from a strong idea to a story investors could say yes to.</p>
            </MountFade>
          </div>
          <MountFade delay={0.7} className="grid grid-cols-3 gap-6 pt-8">
            {caseStudies.map((c) => (
              <div key={c.slug}>
                <p className="text-[34px] leading-none font-medium tracking-[-0.045em] tnum sm:text-[48px]">{c.headline.value}</p>
                <p className="mt-2 text-[13px] text-muted">{c.client}</p>
              </div>
            ))}
          </MountFade>
          <MountFade delay={0.9} className="mt-14 flex items-center gap-3 text-[12px] tracking-[0.14em] text-muted uppercase">
            <span className="h-px w-10 bg-line" /> Scroll to move through the work
            <Icon name="arrow" className="nudge h-3.5 w-3.5 rotate-90" strokeWidth={2} />
          </MountFade>
        </div>
      </section>

      {/* ───── PINNED SIDEWAYS GALLERY ───── */}
      <HorizontalScroll className="pr-5 sm:pr-10">
        {caseStudies.map((c, i) => (
          <Link
            key={c.slug}
            href={`/case-studies/${c.slug}`}
            className="group relative flex h-[72vh] max-h-[640px] min-h-[480px] w-[86vw] max-w-[860px] shrink-0 flex-col justify-between overflow-hidden rounded-2xl p-6 text-white sm:p-10"
          >
            <div className="absolute inset-0">
              <Img src={imgs[i % 3][0]} position={imgs[i % 3][1]} className="transition-transform duration-[1.6s] group-hover:scale-105" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#140b15]/90 via-[#140b15]/25 to-[#140b15]/20" />
            <div className="relative flex items-center justify-between text-[13px] text-white/75">
              <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 backdrop-blur">{c.service}</span>
              <span className="tnum">
                0{i + 1} / 0{caseStudies.length}
              </span>
            </div>
            <div className="relative">
              <p className="text-[80px] leading-[0.85] font-medium tracking-[-0.06em] tnum sm:text-[140px]">{c.headline.value}</p>
              <p className="mt-3 text-[14px] text-white/70">{c.headline.label}</p>
              <div className="mt-8 grid items-end gap-6 border-t border-white/15 pt-6 sm:grid-cols-[1.4fr_1fr]">
                <div>
                  <p className="text-[13px] text-white/60">
                    {c.client} · {c.sector}
                  </p>
                  <h2 className="mt-2 text-[22px] leading-[1.15] font-medium tracking-[-0.025em] sm:text-[28px]">{c.title}</h2>
                </div>
                <span className="inline-flex items-center gap-2 justify-self-start rounded-xl bg-white px-4 py-2.5 text-[14px] font-medium text-[#241025] sm:justify-self-end">
                  Read the story <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" strokeWidth={2} />
                </span>
              </div>
            </div>
          </Link>
        ))}
        <div className="flex h-[72vh] max-h-[640px] min-h-[480px] w-[70vw] max-w-[420px] shrink-0 flex-col justify-end rounded-2xl border border-dashed border-line p-8">
          <p className="font-serif text-[30px] leading-tight italic">Your story could be next.</p>
          <p className="mt-3 text-[15px] text-muted">40+ businesses advised. Most of their work is under NDA, so these are the ones we can share.</p>
          <Link href="/contact" className="mt-6 inline-flex items-center gap-2 text-[15px] font-medium text-accent">
            Start a conversation <Icon name="arrow" className="h-4 w-4" strokeWidth={2} />
          </Link>
        </div>
      </HorizontalScroll>

      {/* ───── IN THEIR WORDS ───── */}
      <Block className="pt-28">
        <Head eyebrow="In their words" title={<>What founders <span className="accent-serif">tell us.</span></>} />
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {testimonials.map((t, i) => (
            <MaskReveal key={t.name} from="bottom" delay={0.1 + i * 0.15} className="rounded-2xl">
              <figure className="flex h-full min-h-[300px] flex-col justify-between border border-line bg-surface/85 p-8 backdrop-blur-sm sm:p-10">
                <blockquote className="text-[24px] leading-[1.3] tracking-[-0.02em] sm:text-[28px]">
                  <span className="accent-serif text-accent">“</span>
                  {t.quote}”
                </blockquote>
                <figcaption className="mt-8 text-[14px]">
                  <span className="font-medium">{t.name}</span>
                  <span className="block text-muted">
                    {t.role}, {t.company}
                  </span>
                </figcaption>
              </figure>
            </MaskReveal>
          ))}
        </div>
      </Block>

      <LandscapeCta title={<>Let’s write your <span className="accent-serif">next chapter.</span></>} />
    </>
  );
}
