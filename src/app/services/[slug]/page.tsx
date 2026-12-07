import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Button, Eyebrow } from "@/components/ui";
import { FaqList, ToolCard } from "@/components/blocks";
import { Icon } from "@/components/Icon";
import { FadeUp, MountFade } from "@/components/motion";
import { CircleReveal, FlipIn, StickySteps } from "@/components/motion2";
import { ChecklistMock, DashboardMock, ModelMock, ProcessMock, ResearchMock, RunwayMock } from "@/components/Mocks";
import { Block, Crumbs, GlassPill, Head, Img, LandscapeCta } from "@/components/page";
import { getService, services } from "@/content/services";
import { caseStudies } from "@/content/caseStudies";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return { title: s.name, description: s.short };
}

const toolsFor: Record<string, string[]> = {
  "startups-ventures": ["valuation-calculator", "pl-calculator", "startup-idea-generator"],
  "small-medium-businesses": ["cash-flow-forecaster", "balance-sheet-generator", "pl-calculator"],
  "enterprises-corporations": ["resource-planner", "cash-flow-forecaster", "balance-sheet-generator"],
  "government-development-organizations": ["resource-planner", "cash-flow-forecaster", "pl-calculator"],
};

const heroImg: Record<string, [string, string]> = {
  "startups-ventures": ["/images/hero-dusk.jpg", "45% 60%"],
  "small-medium-businesses": ["/images/portrait-dusk.jpg", "50% 40%"],
  "enterprises-corporations": ["/images/panel-dusk.jpg", "60% 50%"],
  "government-development-organizations": ["/images/hero-dusk.jpg", "75% 55%"],
};

const stepVisuals = [
  ["/images/hero-dusk.jpg", "35% 60%", <ResearchMock key="r" />],
  ["/images/portrait-dusk.jpg", "50% 35%", <ModelMock key="m" />],
  ["/images/panel-dusk.jpg", "55% 50%", <ChecklistMock key="c" />],
  ["/images/hero-dusk.jpg", "70% 55%", <RunwayMock key="w" />],
  ["/images/portrait-dusk.jpg", "40% 70%", <ProcessMock key="p" />],
  ["/images/panel-dusk.jpg", "30% 50%", <DashboardMock key="d" />],
] as const;

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const idx = services.findIndex((x) => x.slug === s.slug);
  const others = services.filter((x) => x.slug !== s.slug);
  const featuredCase = s.slug === "startups-ventures" ? caseStudies[0] : s.slug === "small-medium-businesses" ? caseStudies[1] : caseStudies[2];
  const [src, pos] = heroImg[s.slug] ?? heroImg["startups-ventures"];

  return (
    <>
      {/* ───── HERO: text left, landscape opens as a growing circle ───── */}
      <section className="px-3 pt-24 sm:px-5 sm:pt-28">
        <div className="mx-auto grid max-w-[1240px] gap-3 lg:grid-cols-[1fr_1fr]">
          <div className="flex flex-col justify-between rounded-2xl border border-line bg-surface/80 p-7 backdrop-blur-sm sm:p-12 lg:min-h-[600px]">
            <MountFade delay={0.05}>
              <Crumbs items={[{ label: "Services", href: "/services" }, { label: s.name }]} />
            </MountFade>
            <div className="mt-14 lg:mt-0">
              <MountFade delay={0.15}>
                <p className="font-serif text-[22px] italic text-accent">Practice 0{idx + 1}</p>
              </MountFade>
              <MountFade delay={0.25}>
                <h1 className="mt-3 text-[40px] leading-[1.02] font-medium tracking-[-0.045em] text-balance sm:text-[58px]">
                  {s.heroTitle} <span className="accent-serif text-accent">{s.heroAccent}</span>
                </h1>
              </MountFade>
              <MountFade delay={0.4}>
                <p className="mt-6 max-w-[500px] text-[16.5px] leading-relaxed text-muted">{s.heroLead}</p>
              </MountFade>
              <MountFade delay={0.55} className="mt-8 flex flex-wrap gap-3">
                <Button href={site.calendly} external arrow>
                  Book a free consultation
                </Button>
                <Button href="#offerings" variant="outline">
                  What we offer
                </Button>
              </MountFade>
            </div>
          </div>
          <CircleReveal className="relative min-h-[420px] overflow-hidden rounded-2xl lg:min-h-[600px]">
            <div className="absolute inset-0">
              <Img src={src} position={pos} />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10" />
            <div className="absolute top-5 left-5">
              <GlassPill>
                <Icon name={s.icon} className="h-4 w-4" /> {s.name}
              </GlassPill>
            </div>
            <MountFade delay={1.2} className="absolute right-5 bottom-5 left-5">
              <div className="rounded-2xl border border-white/15 bg-[#160a17]/60 p-5 text-white backdrop-blur-md sm:max-w-[360px]">
                <p className="text-[11.5px] tracking-[0.14em] text-white/60 uppercase">Built for</p>
                <p className="mt-2 text-[16px] leading-snug">{s.audience}</p>
              </div>
            </MountFade>
          </CircleReveal>
        </div>
      </section>

      {/* ───── PROBLEMS: cards flip up ───── */}
      <Block className="pt-28 sm:pt-32">
        <Head eyebrow="The challenge" title={s.problemsTitle} />
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {s.problems.map((p, i) => (
            <FlipIn key={p.title} delay={0.1 + i * 0.15} className="h-full">
              <div className="flex h-full min-h-[240px] flex-col justify-between rounded-2xl border border-line bg-surface/80 p-7 backdrop-blur-sm">
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-[13px] text-muted">×</span>
                <div>
                  <h3 className="mt-10 text-[21px] font-medium tracking-[-0.02em]">{p.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{p.body}</p>
                </div>
              </div>
            </FlipIn>
          ))}
        </div>
      </Block>

      {/* ───── OFFERINGS: sticky visual that changes per step ───── */}
      <Block id="offerings" className="scroll-mt-20">
        <Head
          eyebrow="What we offer"
          title={
            <>
              A proven path, <span className="accent-serif">step by step.</span>
            </>
          }
          lead="Scroll through the engagement. Each stage builds on the last, and you can start wherever you are."
        />
        <div className="mt-14">
          <StickySteps
            steps={s.offerings.map((o) => ({ title: o.title, body: o.body, points: o.points }))}
            visuals={s.offerings.map((_, i) => {
              const [vs, vp, mock] = stepVisuals[(i + idx) % stepVisuals.length];
              return (
                <div key={i} className="relative h-full w-full">
                  <Img src={vs} position={vp} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  <div className="absolute inset-0 flex items-center justify-center p-8">{mock}</div>
                </div>
              );
            })}
          />
        </div>
      </Block>

      {/* ───── DELIVERABLES: two counter-moving rows ───── */}
      <section className="py-16">
        <Block className="py-0 sm:py-0">
          <Head
            center
            eyebrow="What you walk away with"
            title={
              <>
                Deliverables you can <span className="accent-serif">use on Monday.</span>
              </>
            }
          />
        </Block>
        <div className="mt-12 space-y-3">
          {[0, 1].map((row) => (
            <div key={row} className="marquee overflow-hidden">
              <div className={`marquee__track gap-3 pr-3 ${row ? "marquee__track--reverse" : ""}`}>
                {[...s.deliverables, ...s.outcomes, ...s.deliverables, ...s.outcomes].map((d, k) => (
                  <span
                    key={k}
                    className={`inline-flex items-center gap-2.5 rounded-full border px-5 py-3 text-[16px] whitespace-nowrap ${
                      (k + row) % 3 === 0 ? "border-transparent bg-[#140b15] text-white" : "border-line bg-surface/80"
                    }`}
                  >
                    <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
                      <path d="M5 0.5 L9.5 9 H0.5 Z" fill="var(--accent)" />
                    </svg>
                    {d}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ───── PROOF: featured case ───── */}
      <Block>
        <FadeUp delay={0.1}>
          <Link href={`/case-studies/${featuredCase.slug}`} className="group relative grid overflow-hidden rounded-2xl bg-[#140b15] text-white lg:grid-cols-[1.1fr_1fr]">
            <div className="relative min-h-[300px] overflow-hidden">
              <Img src="/images/hero-dusk.jpg" position="60% 55%" className="transition-transform duration-[1.4s] group-hover:scale-105" />
              <div className="absolute inset-0 bg-[#140b15]/30" />
              <p className="absolute bottom-6 left-6 text-[72px] leading-none font-medium tracking-[-0.06em] tnum sm:text-[110px]">{featuredCase.headline.value}</p>
            </div>
            <div className="flex flex-col justify-center p-8 sm:p-12">
              <Eyebrow className="border-white/15 bg-white/5 text-white/70">Case study · {featuredCase.client}</Eyebrow>
              <h3 className="mt-5 text-[28px] leading-[1.1] font-medium tracking-[-0.03em] sm:text-[34px]">{featuredCase.title}</h3>
              <p className="mt-4 text-[15.5px] leading-relaxed text-white/70">{featuredCase.summary}</p>
              <span className="mt-8 inline-flex items-center gap-2 text-[15px] font-medium">
                Read the full story <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={2} />
              </span>
            </div>
          </Link>
        </FadeUp>
      </Block>

      {/* ───── TOOLS ───── */}
      <Block>
        <Head
          eyebrow="Free tools"
          title={
            <>
              Free tools for <span className="accent-serif">this stage.</span>
            </>
          }
        />
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {(toolsFor[s.slug] ?? []).map((t, i) => (
            <FadeUp key={t} delay={0.1 + i * 0.1}>
              <ToolCard slug={t} />
            </FadeUp>
          ))}
        </div>
      </Block>

      {/* ───── FAQ + OTHER PRACTICES ───── */}
      <Block>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <Head eyebrow="FAQ" title={<>Questions, <span className="accent-serif">answered.</span></>} />
            <FadeUp delay={0.3} className="mt-10">
              <p className="text-[12px] tracking-[0.14em] text-muted uppercase">Other practices</p>
              <ul className="mt-3 border-t border-line">
                {others.map((o) => (
                  <li key={o.slug}>
                    <Link href={`/services/${o.slug}`} className="group flex items-center justify-between border-b border-line py-3.5 text-[15.5px] hover:text-accent">
                      {o.name}
                      <Icon name="arrow" className="h-4 w-4 -rotate-45 transition-transform group-hover:rotate-0" strokeWidth={2} />
                    </Link>
                  </li>
                ))}
              </ul>
            </FadeUp>
          </div>
          <FadeUp delay={0.2} y={40}>
            <FaqList items={s.faqs} />
          </FadeUp>
        </div>
      </Block>

      <LandscapeCta image={src} position={pos} />
    </>
  );
}
