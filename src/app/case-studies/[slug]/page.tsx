import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Eyebrow } from "@/components/ui";
import { Icon } from "@/components/Icon";
import { FadeUp, HeroBackdrop, MountFade } from "@/components/motion";
import { BigNumber, PopStagger, ScrollHighlight, ScrollLine } from "@/components/motion2";
import { Block, Crumbs, Img, LandscapeCta } from "@/components/page";
import { caseStudies, getCaseStudy } from "@/content/caseStudies";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = getCaseStudy(slug);
  return c ? { title: `${c.client} case study`, description: c.summary } : {};
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = getCaseStudy(slug);
  if (!c) notFound();
  const i = caseStudies.findIndex((x) => x.slug === c.slug);
  const next = caseStudies[(i + 1) % caseStudies.length];
  const img = ["/images/hero-dusk.jpg", "/images/portrait-dusk.jpg", "/images/panel-dusk.jpg"][i % 3];

  return (
    <>
      {/* ───── HERO: giant result shrinks as you scroll ───── */}
      <section className="relative h-[100svh] min-h-[640px] max-h-[920px] text-white">
        <div className="absolute inset-0 overflow-hidden bg-[#140b15] [mask-image:linear-gradient(180deg,#000_80%,transparent)]">
          <HeroBackdrop src={img} alt="" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#140b15]/85 via-[#140b15]/20 to-[#140b15]/40" />
        </div>
        <div className="relative mx-auto flex h-full max-w-[1120px] flex-col justify-between px-5 pt-28 pb-28 sm:px-10">
          <MountFade delay={0.05}>
            <Crumbs light items={[{ label: "Case Studies", href: "/case-studies" }, { label: c.client }]} />
          </MountFade>
          <div>
            <BigNumber>
              <p className="text-[110px] leading-[0.82] font-medium tracking-[-0.07em] tnum sm:text-[220px]">{c.headline.value}</p>
            </BigNumber>
            <MountFade delay={0.6}>
              <p className="mt-4 text-[15px] text-white/75">{c.headline.label}</p>
              <h1 className="mt-6 max-w-[760px] text-[30px] leading-[1.08] font-medium tracking-[-0.035em] text-balance sm:text-[46px]">{c.title}</h1>
            </MountFade>
            <MountFade delay={0.8} className="mt-10 grid grid-cols-2 gap-4 border-t border-white/15 pt-6 text-[13.5px] sm:grid-cols-4">
              {[
                ["Client", c.client],
                ["Sector", c.sector],
                ["Service", c.service],
                ["Duration", c.duration],
              ].map(([k, v]) => (
                <div key={k}>
                  <p className="text-white/50">{k}</p>
                  <p className="mt-1">{v}</p>
                </div>
              ))}
            </MountFade>
          </div>
        </div>
      </section>

      {/* ───── CHALLENGE ───── */}
      <Block className="pt-20">
        <div className="grid gap-8 lg:grid-cols-[220px_1fr]">
          <p className="text-[12px] tracking-[0.14em] text-muted uppercase">(01) The challenge</p>
          <ScrollHighlight className="text-[24px] leading-[1.3] font-medium tracking-[-0.025em] sm:text-[34px]" text={c.challenge} />
        </div>
      </Block>

      {/* ───── APPROACH: vertical line fills ───── */}
      <Block>
        <div className="grid gap-10 lg:grid-cols-[220px_1fr]">
          <p className="text-[12px] tracking-[0.14em] text-muted uppercase lg:sticky lg:top-28 lg:self-start">(02) Our approach</p>
          <div className="relative grid grid-cols-[24px_1fr] gap-x-6">
            <ScrollLine vertical className="w-[2px] justify-self-center" />
            <ol className="space-y-12">
              {c.approach.map((a, k) => (
                <FadeUp key={a.title} as="li" delay={0.1} y={30}>
                  <p className="font-serif text-[22px] italic text-accent">Step {k + 1}</p>
                  <h3 className="mt-1 text-[24px] font-medium tracking-[-0.025em] sm:text-[28px]">{a.title}</h3>
                  <p className="mt-2 max-w-[560px] text-[16px] leading-relaxed text-muted">{a.body}</p>
                </FadeUp>
              ))}
            </ol>
          </div>
        </div>
      </Block>

      {/* ───── DELIVERABLES ───── */}
      <Block className="pt-0 sm:pt-0">
        <div className="grid gap-8 lg:grid-cols-[220px_1fr]">
          <p className="text-[12px] tracking-[0.14em] text-muted uppercase">(03) Deliverables</p>
          <PopStagger className="flex flex-wrap gap-2.5">
            {c.deliverables.map((d) => (
              <span key={d} className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/80 px-4 py-2.5 text-[15px] backdrop-blur-sm">
                <Icon name="spark" className="h-4 w-4 text-accent" />
                {d}
              </span>
            ))}
          </PopStagger>
        </div>
      </Block>

      {/* ───── RESULTS (dark band) ───── */}
      <section className="px-3 py-8 sm:px-5">
        <FadeUp delay={0.1}>
          <div className="relative mx-auto grid max-w-[1240px] gap-10 overflow-hidden rounded-2xl bg-[#140b15] px-7 py-16 text-white sm:px-14 sm:py-20 lg:grid-cols-2">
            <div aria-hidden="true" className="absolute -bottom-32 -left-24 h-[420px] w-[420px] rounded-full bg-[#993b86] opacity-45 blur-[120px]" />
            <div className="relative">
              <Eyebrow className="border-white/15 bg-white/5 text-white/70">(04) Results</Eyebrow>
              <p className="mt-6 font-serif text-[34px] leading-[1.15] italic sm:text-[44px]">“{c.takeaway}”</p>
            </div>
            <PopStagger className="relative space-y-3 self-end">
              {c.results.map((r) => (
                <div key={r} className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.05] p-5 backdrop-blur">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-[#993b86]">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" aria-hidden="true">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                  <p className="text-[16px] leading-relaxed">{r}</p>
                </div>
              ))}
            </PopStagger>
          </div>
        </FadeUp>
      </section>

      {/* ───── NEXT CASE ───── */}
      <Block>
        <FadeUp delay={0.1}>
          <Link href={`/case-studies/${next.slug}`} className="group relative block overflow-hidden rounded-2xl p-8 text-white sm:p-12">
            <div className="absolute inset-0">
              <Img src="/images/panel-dusk.jpg" position="50% 60%" className="transition-transform duration-[1.4s] group-hover:scale-105" />
            </div>
            <div className="absolute inset-0 bg-[#140b15]/55" />
            <div className="relative flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
              <div>
                <p className="text-[12px] tracking-[0.14em] text-white/60 uppercase">Next case study</p>
                <p className="mt-3 text-[28px] leading-tight font-medium tracking-[-0.03em] sm:text-[40px]">{next.title}</p>
              </div>
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white text-[#241025] transition-transform group-hover:-rotate-45">
                <Icon name="arrow" className="h-5 w-5" strokeWidth={2} />
              </span>
            </div>
          </Link>
        </FadeUp>
      </Block>

      <LandscapeCta title={<>Want results like <span className="accent-serif">{c.client}’s?</span></>} />
    </>
  );
}
