import type { Metadata } from "next";
import Link from "next/link";
import { Button, Eyebrow } from "@/components/ui";
import { Icon } from "@/components/Icon";
import { FadeUp, MountFade, WordsReveal } from "@/components/motion";
import { ParallaxImg, RingDraw, ScrollHighlight, ScrollLine, TiltCard } from "@/components/motion2";
import { ChecklistMock, DashboardMock, ProcessMock, ResearchMock } from "@/components/Mocks";
import { Block, Crumbs, Head, Img, LandscapeCta } from "@/components/page";
import { CountUp } from "@/components/CountUp";
import { services, processSteps } from "@/content/services";
import { engagementModels } from "@/content/company";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description: "Advisory for startups, SMEs, enterprises and public institutions: fundraising, operations, outsourced finance, digital transformation and research.",
};

const mocks = [<ChecklistMock key="a" />, <ProcessMock key="b" />, <DashboardMock key="c" />, <ResearchMock key="d" />];
const imgs = [
  ["/images/hero-dusk.jpg", "40% 60%"],
  ["/images/portrait-dusk.jpg", "50% 35%"],
  ["/images/panel-dusk.jpg", "65% 50%"],
  ["/images/hero-dusk.jpg", "75% 70%"],
];
const chips = [
  ["$350K+", "raised by our startup clients"],
  ["2–4 mo", "typical project to full structure"],
  ["3", "workstreams: digital, AI, efficiency"],
  ["Policy", "grade research and evaluation"],
];

export default function ServicesPage() {
  return (
    <>
      {/* ───── HERO: landscape card, ring draws itself ───── */}
      <section className="px-3 pt-24 sm:px-5 sm:pt-28">
        <div className="relative mx-auto flex min-h-[640px] max-w-[1240px] flex-col justify-between overflow-hidden rounded-2xl p-6 text-white sm:min-h-[700px] sm:p-12">
          <div className="absolute inset-0">
            <Img src="/images/hero-dusk.jpg" position="50% 55%" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#140b15]/80 via-[#140b15]/10 to-[#140b15]/30" />
          <RingDraw className="pointer-events-none absolute top-[3%] -right-10 h-[180px] w-[180px] sm:top-[9%] sm:right-[10%] sm:h-[340px] sm:w-[340px]" />
          <MountFade delay={0.05} className="relative">
            <Crumbs light items={[{ label: "Services" }]} />
          </MountFade>
          <div className="relative grid items-end gap-10 lg:grid-cols-[1.3fr_1fr]">
            <h1 className="text-[46px] leading-[1] font-medium tracking-[-0.05em] sm:text-[80px]">
              <WordsReveal text="Advice that moves the" accent="business." />
            </h1>
            <div>
              <MountFade delay={0.5}>
                <p className="max-w-[360px] text-[15.5px] leading-relaxed text-white/75">Four practices, one senior team. Pick your stage and we bring the method, the people and the follow-through.</p>
              </MountFade>
              <div className="mt-5 space-y-2">
                {services.map((s, i) => (
                  <MountFade key={s.slug} delay={0.65 + i * 0.1}>
                    <a href={`#${s.slug}`} className="group flex items-center justify-between rounded-xl border border-white/15 bg-white/10 py-2 pr-2 pl-4 text-[14px] backdrop-blur-md transition-colors hover:bg-white/20">
                      <span>
                        <span className="mr-3 text-white/50 tnum">0{i + 1}</span>
                        {s.name}
                      </span>
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#241025] transition-transform group-hover:rotate-45">
                        <Icon name="arrow" className="h-3.5 w-3.5 rotate-90" strokeWidth={2.2} />
                      </span>
                    </a>
                  </MountFade>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───── OVERVIEW: highlight-on-scroll statement ───── */}
      <Block className="pt-28 sm:pt-32">
        <div className="grid gap-8 lg:grid-cols-[220px_1fr]">
          <p className="text-[12px] tracking-[0.14em] text-muted uppercase">(00) Overview</p>
          <div>
            <ScrollHighlight
              className="text-[26px] leading-[1.25] font-medium tracking-[-0.03em] sm:text-[36px]"
              text="Every practice runs on the same method: research before opinions, numbers behind every call and hands-on delivery. What changes is the problem we point it at and the specialists we bring to the table."
            />
            <div className="mt-14 grid grid-cols-3 gap-6 border-t border-line pt-8">
              {[
                [4, "", "", "Practices, one team"],
                [40, "", "+", "Businesses advised"],
                [6, "", "", "Free tools we built"],
              ].map(([v, p, s, l]) => (
                <div key={l as string}>
                  <p className="text-[44px] leading-none font-medium tracking-[-0.05em] sm:text-[60px]">
                    <CountUp to={v as number} prefix={p as string} suffix={s as string} />
                  </p>
                  <p className="mt-3 text-[13.5px] text-muted">{l}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Block>

      {/* ───── PRACTICES: alternating blocks, every second one dark ───── */}
      {services.map((s, i) => {
        const dark = i % 2 === 1;
        const [src, pos] = imgs[i];
        return (
          <section key={s.slug} id={s.slug} className="scroll-mt-24 px-3 py-6 sm:px-5">
            <div className={`mx-auto max-w-[1240px] rounded-2xl ${dark ? "bg-[#140b15] text-white" : ""}`}>
              <div className={`grid items-center gap-10 px-4 py-10 sm:px-10 sm:py-16 lg:grid-cols-2 lg:gap-16 ${dark ? "" : "lg:[&>*:first-child]:order-2"}`}>
                <FadeUp delay={0.1} y={50}>
                  <ParallaxImg src={src} position={pos} className="h-[380px] rounded-2xl sm:h-[540px]">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent" />
                    <div className="absolute inset-0 flex items-center justify-center p-6">{mocks[i]}</div>
                    <div className="absolute bottom-4 left-4 flex items-center gap-3 rounded-xl border border-white/15 bg-black/35 px-4 py-3 text-white backdrop-blur-md">
                      <span className="text-[28px] leading-none font-medium tracking-[-0.04em]">{chips[i][0]}</span>
                      <span className="max-w-[140px] text-[12px] leading-tight text-white/75">{chips[i][1]}</span>
                    </div>
                  </ParallaxImg>
                </FadeUp>
                <div>
                  <FadeUp delay={0.1}>
                    <Eyebrow className={dark ? "border-white/15 bg-white/5 text-white/70" : ""}>Practice 0{i + 1}</Eyebrow>
                  </FadeUp>
                  <FadeUp delay={0.2}>
                    <h2 className="mt-5 text-[36px] leading-[1.04] font-medium tracking-[-0.04em] sm:text-[48px]">{s.name}</h2>
                  </FadeUp>
                  <FadeUp delay={0.3}>
                    <p className={`mt-4 text-[16px] leading-relaxed ${dark ? "text-white/70" : "text-muted"}`}>{s.short}</p>
                  </FadeUp>
                  <ul className={`mt-8 border-t ${dark ? "border-white/10" : "border-line"}`}>
                    {s.offerings.map((o, k) => (
                      <FadeUp key={o.title} as="li" delay={0.15 + k * 0.08} y={16}>
                        <div className={`flex items-center justify-between gap-4 border-b py-4 ${dark ? "border-white/10" : "border-line"}`}>
                          <span className="flex items-baseline gap-4 text-[15.5px]">
                            <span className={`text-[12px] tnum ${dark ? "text-white/40" : "text-muted"}`}>0{k + 1}</span>
                            {o.title}
                          </span>
                          <span className={`hidden text-[13px] sm:block ${dark ? "text-white/50" : "text-muted"}`}>{o.points.length} areas</span>
                        </div>
                      </FadeUp>
                    ))}
                  </ul>
                  <FadeUp delay={0.3}>
                    <p className={`mt-7 text-[11.5px] tracking-[0.14em] uppercase ${dark ? "text-white/50" : "text-muted"}`}>Typical outcomes</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {s.outcomes.map((o) => (
                        <span key={o} className={`rounded-full border px-3 py-1.5 text-[13px] ${dark ? "border-white/15 text-white/85" : "border-line bg-surface/70"}`}>
                          {o}
                        </span>
                      ))}
                    </div>
                  </FadeUp>
                  <FadeUp delay={0.4} className="mt-8">
                    {dark ? (
                      <Link href={`/services/${s.slug}`} className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-[15px] font-medium text-[#241025] transition-transform hover:-translate-y-0.5">
                        Explore the practice <Icon name="arrow" className="h-4 w-4" strokeWidth={2} />
                      </Link>
                    ) : (
                      <Button href={`/services/${s.slug}`} arrow>
                        Explore the practice
                      </Button>
                    )}
                  </FadeUp>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* ───── PROCESS: line fills as you scroll ───── */}
      <Block className="pt-24 sm:pt-32">
        <Head
          eyebrow="How it works"
          title={
            <>
              From first call to <span className="accent-serif">follow-through.</span>
            </>
          }
        />
        <div className="mt-14">
          <ScrollLine className="h-px w-full" />
          <div className="mt-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((p, i) => (
              <FadeUp key={p.n} delay={0.1 + i * 0.12}>
                <p className="font-serif text-[46px] leading-none italic text-accent">{p.n}</p>
                <h3 className="mt-4 text-[19px] font-medium tracking-[-0.02em]">{p.title}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{p.body}</p>
              </FadeUp>
            ))}
          </div>
        </div>
      </Block>

      {/* ───── ENGAGEMENT MODELS: tilt cards ───── */}
      <Block>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Head
            eyebrow="Engagement models"
            title={
              <>
                Ways to work <span className="accent-serif">together.</span>
              </>
            }
          />
          <FadeUp delay={0.3}>
            <p className="max-w-[360px] text-[15px] leading-relaxed text-muted">Start small and prove value, or commit to the full journey. Every model is led by senior advisors.</p>
          </FadeUp>
        </div>
        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {engagementModels.map((m, i) => (
            <FadeUp key={m.name} delay={0.15 + i * 0.12} className="h-full">
              <TiltCard className={`relative flex flex-col overflow-hidden rounded-2xl border p-7 ${m.featured ? "border-transparent bg-[#140b15] text-white" : "border-line bg-surface/80 backdrop-blur-sm"}`}>
                {m.featured && <div aria-hidden="true" className="absolute -top-20 -right-20 h-60 w-60 rounded-full bg-[#993b86] opacity-50 blur-[80px]" />}
                <div className="relative flex h-full flex-col" style={{ transform: "translateZ(30px)" }}>
                  <div className="flex items-center justify-between">
                    <span className={`text-[12px] tnum ${m.featured ? "text-white/50" : "text-muted"}`}>{m.cadence}</span>
                    {m.featured && <span className="rounded-full bg-white px-2.5 py-1 text-[11px] font-medium text-[#241025]">Most chosen</span>}
                  </div>
                  <p className="mt-8 text-[24px] font-medium tracking-[-0.03em]">{m.name}</p>
                  <p className={`mt-2 text-[14.5px] leading-relaxed ${m.featured ? "text-white/70" : "text-muted"}`}>{m.body}</p>
                  <ul className={`mt-6 flex-1 space-y-2.5 rounded-xl p-4 text-[14px] ${m.featured ? "bg-white/[0.06]" : "bg-surface-2/60"}`}>
                    {m.points.map((p) => (
                      <li key={p} className="flex gap-2.5">
                        <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${m.featured ? "bg-[#e3a6d6]" : "bg-accent"}`} />
                        {p}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={site.calendly}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-6 flex items-center justify-between rounded-xl py-2 pr-2 pl-5 text-[15px] font-medium ${m.featured ? "bg-white text-[#241025]" : "bg-[#241025] text-white dark:bg-white dark:text-[#241025]"}`}
                  >
                    {m.cta}
                    <span className={`flex h-8 w-8 items-center justify-center rounded-lg ${m.featured ? "bg-accent text-white" : "bg-white/15 dark:bg-accent dark:text-white"}`}>
                      <Icon name="arrow" className="h-4 w-4" strokeWidth={2} />
                    </span>
                  </a>
                </div>
              </TiltCard>
            </FadeUp>
          ))}
        </div>
      </Block>

      <LandscapeCta image="/images/panel-dusk.jpg" position="50% 50%" title={<>Not sure which practice <span className="accent-serif">fits?</span></>} lead="Tell us where you are. In 30 minutes we’ll map the right starting point, free." />
    </>
  );
}
