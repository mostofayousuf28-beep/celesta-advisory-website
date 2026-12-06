import Link from "next/link";
import { Button, Check, Eyebrow } from "@/components/ui";
import { FaqList, ToolCard } from "@/components/blocks";
import { CountUp } from "@/components/CountUp";
import { Icon } from "@/components/Icon";
import { LogoMark } from "@/components/Logo";
import { FadeUp, HeroBackdrop, MountFade, SlideIn, StackedCards, WordsReveal } from "@/components/motion";
import { ChecklistMock, DashboardMock, LandscapePanel, ModelMock, ProcessMock, ResearchMock, RunwayMock } from "@/components/Mocks";
import { site } from "@/lib/site";
import { services } from "@/content/services";
import { clients, homeFaqs, engagementModels, testimonials } from "@/content/company";
import { caseStudies } from "@/content/caseStudies";
import { tools } from "@/content/tools";

/* Section shell used across the page, matching Nouva's 96px rhythm and 1120px container */
function Block({ id, children, className = "" }: { id?: string; children: React.ReactNode; className?: string }) {
  return (
    <section id={id} className={`relative px-5 py-20 sm:px-10 sm:py-24 ${className}`}>
      <div className="mx-auto w-full max-w-[1120px]">{children}</div>
    </section>
  );
}

function Head({ eyebrow, title, lead, center }: { eyebrow: string; title: React.ReactNode; lead?: string; center?: boolean }) {
  return (
    <div className={`${center ? "mx-auto text-center" : ""} max-w-[650px]`}>
      <FadeUp delay={0.2}>
        <Eyebrow>{eyebrow}</Eyebrow>
      </FadeUp>
      <FadeUp delay={0.4}>
        <h2 className="mt-5 text-[34px] leading-[1.06] font-medium tracking-[-0.04em] text-balance sm:text-[48px]">{title}</h2>
      </FadeUp>
      {lead && (
        <FadeUp delay={0.5}>
          <p className="mt-4 text-[16.5px] leading-relaxed text-muted">{lead}</p>
        </FadeUp>
      )}
    </div>
  );
}

const serviceMocks = [<ChecklistMock key="a" />, <ProcessMock key="b" />, <DashboardMock key="c" />, <ResearchMock key="d" />];

export default function Home() {
  const tickerItems = [
    ...testimonials.map((t) => ({ kind: "quote" as const, ...t })),
    ...caseStudies.map((c) => ({ kind: "result" as const, value: c.headline.value, label: c.headline.label, client: c.client, slug: c.slug })),
  ];
  // items: 0-1 quotes, 2-4 results. Each column gets its own order so neighbours never match.
  const orders = [[0, 2, 3, 1, 4], [4, 1, 2, 0, 3], [3, 0, 4, 1, 2]];
  const col = (c: number) => orders[c].map((k) => tickerItems[k]);

  return (
    <>
      {/* ───────────── HERO: landscape, sticky content, word blur-in ───────────── */}
      <section className="relative h-[100svh] min-h-[640px] max-h-[900px] text-white">
        <div className="absolute inset-0 overflow-hidden bg-[#1a0b1b] [mask-image:linear-gradient(180deg,#000_78%,transparent)]">
          <HeroBackdrop src="/images/hero-dusk.jpg" alt="A lone figure walking toward a warm glow across dusk-lit purple hills" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/5 to-black/30" />
        </div>
        <div className="relative flex h-full flex-col items-center justify-center px-5 pt-16 text-center">
          <MountFade delay={0.15}>
            <a
              href={site.calendly}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 py-1 pr-3.5 pl-1 text-[13px] text-white/85 backdrop-blur-md transition-colors hover:bg-white/15"
            >
              <span className="rounded-full bg-white px-2.5 py-0.5 text-[12px] font-medium text-[#241025]">New</span>
              Ontik Advisory is now Celesta
            </a>
          </MountFade>
          <h1 className="mt-7 max-w-[860px] text-[44px] leading-[1.02] font-medium tracking-[-0.045em] text-balance sm:text-[72px]">
            <WordsReveal text="Strategic advisory for businesses at every" accent="stage." />
          </h1>
          <MountFade delay={0.4}>
            <p className="mx-auto mt-6 max-w-[440px] text-[17px] leading-relaxed text-white/75">
              Research, financial advisory and digital transformation that turn uncertainty into direction.
            </p>
          </MountFade>
          <MountFade delay={0.5} className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href={site.calendly}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-[15px] font-medium text-[#241025] transition-transform hover:-translate-y-0.5"
            >
              Book a free 30-min call
              <Icon name="arrow" className="h-4 w-4" strokeWidth={2} />
            </a>
            <Link href="/services" className="inline-flex items-center rounded-xl border border-white/30 px-5 py-3 text-[15px] font-medium text-white backdrop-blur-sm hover:bg-white/10">
              Explore services
            </Link>
          </MountFade>
          <MountFade delay={1} className="mt-14">
            <a href="#direction" className="flex flex-col items-center gap-1.5 text-[11.5px] tracking-[0.16em] text-white/70 uppercase">
              Scroll to discover
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="nudge" aria-hidden="true">
                <path d="M6 9l6 6 6-6" />
              </svg>
            </a>
          </MountFade>
        </div>
      </section>

      {/* ───────────── DIRECTION + STATS (Nouva "benefits" cards, staggered) ───────────── */}
      <Block id="direction" className="pt-10 sm:pt-12">
        <FadeUp delay={0.2}>
          <h2 className="mx-auto max-w-[900px] text-center text-[32px] leading-[1.12] font-medium tracking-[-0.04em] text-balance sm:text-[48px]">
            Businesses don’t fail due to lack of effort. <span className="text-muted">They fail due to lack of </span>
            <span className="accent-serif text-accent">direction.</span>
          </h2>
        </FadeUp>
        <div className="mx-auto mt-14 grid max-w-[900px] gap-4 md:grid-cols-3 md:items-start">
          {[
            { v: 40, p: "", s: "+", t: "Businesses advised", d: "Startups, SMEs, enterprises and public institutions across Bangladesh and beyond." },
            { v: 350, p: "$", s: "K+", t: "Capital raised by clients", d: "From US angels to Accelerating Asia, with investor materials we built together." },
            { v: 3, p: "", s: " years", t: "Of focused advisory", d: "Same team since Ontik Advisory. A new name, the same commitment." },
          ].map((c, i) => (
            <FadeUp key={c.t} delay={0.2 + i * 0.2} className={i === 1 ? "md:mt-12" : ""}>
              <div className="flex min-h-[300px] flex-col justify-between rounded-2xl border border-line bg-surface/80 p-6 backdrop-blur-sm">
                <p className="text-[46px] leading-none font-medium tracking-[-0.045em]">
                  <CountUp to={c.v} prefix={c.p} suffix={c.s} />
                </p>
                <p className="text-[15px] leading-relaxed text-muted">
                  <span className="text-fg">{c.t}.</span> {c.d}
                </p>
              </div>
            </FadeUp>
          ))}
        </div>
      </Block>

      {/* ───────────── LOGOS ───────────── */}
      <section className="px-5 pb-6">
        <p className="text-center text-[12.5px] tracking-[0.14em] text-muted uppercase">Trusted by founders and teams at</p>
        <div className="marquee mx-auto mt-6 max-w-[1120px] overflow-hidden">
          <div className="marquee__track gap-14 pr-14">
            {[...clients, ...clients].map((c, i) => (
              <span key={i} className="text-[22px] font-medium tracking-[-0.03em] whitespace-nowrap text-muted/70">
                {c}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── THREE WAYS (Nouva feature cards with product shots) ───────────── */}
      <Block>
        <Head
          eyebrow="What we do"
          title={
            <>
              Three ways we move a business <span className="accent-serif">forward.</span>
            </>
          }
        />
        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {[
            { t: "Launch & raise", d: "Market research, financial models and investor materials that hold up to scrutiny.", m: <ModelMock />, pos: "50% 30%" },
            { t: "Operate & scale", d: "Process design and outsourced finance that give growing businesses control.", m: <ProcessMock />, pos: "30% 60%" },
            { t: "Transform with data", d: "Digital, AI and data strategy that turns systems into better decisions.", m: <DashboardMock />, pos: "70% 50%" },
          ].map((c, i) => (
            <FadeUp key={c.t} delay={0.2 + i * 0.2}>
              <div className="h-full rounded-2xl border border-line bg-surface/80 p-3 backdrop-blur-sm">
                <LandscapePanel className="h-[260px]" src="/images/hero-dusk.jpg" position={c.pos}>
                  {c.m}
                </LandscapePanel>
                <div className="px-3 pt-5 pb-4">
                  <h3 className="text-[20px] font-medium tracking-[-0.02em]">{c.t}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{c.d}</p>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </Block>

      {/* ───────────── WHO WE SERVE: sticky stacked cards that scale down ───────────── */}
      <Block id="services">
        <Head
          eyebrow="Who we serve"
          title={
            <>
              End-to-end advisory, shaped to your <span className="accent-serif">stage.</span>
            </>
          }
          lead="An extended advisory team across strategy, operations, financial planning and digital transformation."
        />
        <div className="mt-14">
          <StackedCards>
            {services.map((s, i) => (
              <div key={s.slug} className="grid gap-3 rounded-2xl border border-line bg-surface p-3 shadow-[0_30px_80px_-50px_rgba(36,16,37,0.6)] md:grid-cols-2">
                <LandscapePanel className="h-[280px] md:h-[380px]" src={i % 2 ? "/images/portrait-dusk.jpg" : "/images/hero-dusk.jpg"} position={["40% 60%", "50% 40%", "65% 55%", "50% 70%"][i]}>
                  {serviceMocks[i]}
                </LandscapePanel>
                <div className="flex flex-col justify-center p-5 sm:p-8">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-soft text-accent">
                    <Icon name={s.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="mt-6 text-[28px] leading-tight font-medium tracking-[-0.03em]">{s.name}</h3>
                  <p className="mt-3 text-[15.5px] leading-relaxed text-muted">{s.short}</p>
                  <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                    {s.offerings.map((o) => (
                      <li key={o.title} className="flex gap-2 text-[14px]">
                        <Check className="mt-0.5" />
                        {o.title}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-7">
                    <Button href={`/services/${s.slug}`} arrow>
                      See how we help
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </StackedCards>
        </div>
      </Block>

      {/* ───────────── WHY CELESTA (Nouva "endless possibilities" bento) ───────────── */}
      <Block>
        <Head
          eyebrow="Why Celesta"
          title={
            <>
              One partner, <span className="accent-serif">every stage.</span>
            </>
          }
        />
        <div className="mt-14 grid gap-4 lg:grid-cols-[1fr_1.4fr]">
          <FadeUp delay={0.2}>
            <div className="relative flex h-full min-h-[420px] flex-col justify-end overflow-hidden rounded-2xl p-7 text-white">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/portrait-dusk.jpg" alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <div className="relative">
                <LogoMark className="h-8 w-8" />
                <p className="mt-5 text-[30px] leading-[1.08] font-medium tracking-[-0.035em]">
                  Direction before <span className="accent-serif">execution.</span>
                </p>
                <p className="mt-3 max-w-[320px] text-[15px] text-white/75">Celesta means clarity and elevation. The triangle is direction.</p>
                <a href={site.calendly} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex rounded-xl bg-white px-4 py-2.5 text-[14px] font-medium text-[#241025]">
                  Book a free call
                </a>
              </div>
            </div>
          </FadeUp>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ["Research-driven", "Every recommendation starts with primary and secondary research.", "chart"],
              ["Practical execution", "Plans your team can actually run on Monday.", "rocket"],
              ["Insight-led decisions", "Models, scenarios and data behind every call.", "gem"],
              ["Partner, not vendor", "We co-create with your team and stay through execution.", "people"],
              ["Transparent scope", "Clear deliverables and timelines agreed up front.", "scale"],
              ["Investor-grade output", "Materials built to international standards.", "flow"],
            ].map(([t, d, ic], i) => (
              <FadeUp key={t} delay={0.2 + (i % 2) * 0.15 + Math.floor(i / 2) * 0.1}>
                <div className="h-full rounded-2xl border border-line bg-surface/80 p-6 backdrop-blur-sm">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-surface-2 text-accent">
                    <Icon name={ic} className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 text-[18px] font-medium tracking-[-0.02em]">{t}</h3>
                  <p className="mt-1.5 text-[14.5px] leading-relaxed text-muted">{d}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </Block>

      {/* ───────────── COMPARISON (Celesta card slides in from the right) ───────────── */}
      <Block>
        <Head
          center
          eyebrow="The difference"
          title={
            <>
              Typical consulting falls short. <span className="text-muted">Here’s why businesses choose</span>{" "}
              <span className="accent-serif text-accent">Celesta.</span>
            </>
          }
        />
        <div className="mx-auto mt-14 grid max-w-[900px] items-center gap-4 md:grid-cols-2">
          <FadeUp delay={0.2}>
            <div className="rounded-2xl border border-line bg-surface/70 p-7 backdrop-blur-sm">
              <p className="text-[17px] font-medium text-muted">Typical consultancy</p>
              <ul className="mt-6 space-y-4 text-[15px] text-muted">
                {["Generic frameworks reused everywhere", "A report handed over, then gone", "Advice without the numbers behind it", "Senior people sell, juniors deliver", "Billed by the hour"].map((x) => (
                  <li key={x} className="flex items-center gap-3">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full border border-line text-[11px]">×</span>
                    {x}
                  </li>
                ))}
              </ul>
            </div>
          </FadeUp>
          <SlideIn delay={0.2}>
            <div className="relative overflow-hidden rounded-2xl p-8 text-white shadow-[0_40px_90px_-40px_rgba(83,31,85,0.8)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/hero-dusk.jpg" alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover object-[60%_40%]" loading="lazy" />
              <div className="absolute inset-0 bg-[#241025]/55" />
              <div className="relative">
                <p className="flex items-center gap-2 text-[17px] font-medium">
                  <LogoMark className="h-5 w-5" /> Celesta
                </p>
                <ul className="mt-6 space-y-4 text-[15px]">
                  {["Research-led, built for your context", "We stay through execution", "Scenario models behind every call", "Senior advisors on every engagement", "Scoped and priced by outcome"].map((x) => (
                    <li key={x} className="flex items-center gap-3">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-[#993b86]">
                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round">
                          <path d="M5 12.5l4.5 4.5L19 7.5" />
                        </svg>
                      </span>
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </SlideIn>
        </div>
      </Block>

      {/* ───────────── FREE TOOLS ───────────── */}
      <Block id="tools">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Head
            eyebrow="Free business tools"
            title={
              <>
                Run the numbers before you <span className="accent-serif">run the business.</span>
              </>
            }
            lead="Six free tools our team built for founders and finance leads. No sign-up, and nothing you type leaves your browser."
          />
          <FadeUp delay={0.4}>
            <Button href="/tools" arrow>
              Open all tools
            </Button>
          </FadeUp>
        </div>
        <div className="mt-12 grid gap-4 lg:grid-cols-[1.2fr_1fr]">
          <FadeUp delay={0.2}>
            <Link href="/tools/pl-calculator" className="group block h-full rounded-2xl border border-line bg-surface/80 p-3 backdrop-blur-sm">
              <LandscapePanel className="h-[300px] lg:h-[500px]" src="/images/hero-dusk.jpg" position="45% 60%">
                <div className="flex w-full items-center justify-center gap-4">
                  <ModelMock />
                  <div className="hidden sm:block">
                    <RunwayMock />
                  </div>
                </div>
              </LandscapePanel>
              <div className="flex items-end justify-between gap-4 px-3 pt-5 pb-3">
                <div>
                  <h3 className="text-[22px] font-medium tracking-[-0.025em]">P&amp;L Calculator</h3>
                  <p className="mt-1.5 text-[15px] text-muted">Burn rate, break-even and runway, live as you type.</p>
                </div>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line transition-colors group-hover:bg-accent group-hover:text-on-accent">
                  <Icon name="arrow" className="h-4 w-4" strokeWidth={2} />
                </span>
              </div>
            </Link>
          </FadeUp>
          <div className="grid gap-4 sm:grid-cols-2">
            {tools
              .filter((t) => t.slug !== "pl-calculator")
              .slice(0, 4)
              .map((t, i) => (
                <FadeUp key={t.slug} delay={0.2 + i * 0.1}>
                  <ToolCard slug={t.slug} />
                </FadeUp>
              ))}
          </div>
        </div>
      </Block>

      {/* ───────────── TESTIMONIALS + RESULTS (vertical ticker columns) ───────────── */}
      <Block>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Head
            eyebrow="Client words & results"
            title={
              <>
                Founders who never <span className="accent-serif">looked back.</span>
              </>
            }
          />
          <FadeUp delay={0.4}>
            <div className="inline-flex items-center gap-3 rounded-2xl border border-line bg-surface/80 px-5 py-3 backdrop-blur">
              <span className="text-[30px] leading-none font-medium tnum">{site.googleRating}</span>
              <span className="text-[13px] text-muted">
                <span className="block text-accent">★★★★★</span>Rated on Google
              </span>
            </div>
          </FadeUp>
        </div>
        <FadeUp delay={0.2} className="mt-12">
          <div className="grid h-[560px] gap-4 overflow-hidden md:grid-cols-3">
            {[0, 1, 2].map((start, ci) => (
              <div key={ci} className={`vticker ${ci === 1 ? "vticker--reverse" : ""} ${ci > 0 ? "hidden md:block" : ""}`} style={{ ["--dur" as string]: `${34 + ci * 6}s` }}>
                <div className="vticker__track gap-4 pb-4">
                  {[...col(start), ...col(start)].map((it, k) =>
                    it.kind === "quote" ? (
                      <figure key={k} className="rounded-2xl border border-line bg-surface/85 p-6 backdrop-blur-sm">
                        <blockquote className="text-[17px] leading-snug tracking-[-0.01em]">“{it.quote}”</blockquote>
                        <figcaption className="mt-5 text-[13.5px]">
                          <span className="font-medium">{it.name}</span>
                          <span className="block text-muted">
                            {it.role}, {it.company}
                          </span>
                        </figcaption>
                      </figure>
                    ) : (
                      <Link key={k} href={`/case-studies/${it.slug}`} className="relative block overflow-hidden rounded-2xl p-6 text-white">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={k % 2 ? "/images/hero-dusk.jpg" : "/images/portrait-dusk.jpg"} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
                        <div className="absolute inset-0 bg-[#1a0b1b]/55" />
                        <div className="relative">
                          <p className="text-[13px] text-white/70">{it.client}</p>
                          <p className="mt-3 text-[40px] leading-none font-medium tracking-[-0.04em] tnum">{it.value}</p>
                          <p className="mt-2 text-[14px] text-white/80">{it.label}</p>
                          <p className="mt-4 text-[13px] font-medium">Read the story →</p>
                        </div>
                      </Link>
                    ),
                  )}
                </div>
              </div>
            ))}
          </div>
        </FadeUp>
      </Block>

      {/* ───────────── WAYS TO WORK (Nouva pricing) ───────────── */}
      <Block>
        <Head
          center
          eyebrow="Ways to work with us"
          title={
            <>
              Start small. Stay as long as it <span className="accent-serif">helps.</span>
            </>
          }
        />
        <div className="mt-14 grid gap-4 lg:grid-cols-3">
          {engagementModels.map((m, i) => (
            <FadeUp key={m.name} delay={0.2 + i * 0.1}>
              <div
                className={`relative flex h-full flex-col overflow-hidden rounded-2xl border p-7 ${
                  m.featured ? "border-transparent text-white" : "border-line bg-surface/80 backdrop-blur-sm"
                }`}
              >
                {m.featured && (
                  <>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/images/portrait-dusk.jpg" alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
                    <div className="absolute inset-0 bg-[#1a0b1b]/60" />
                  </>
                )}
                <div className="relative flex h-full flex-col">
                  <div className="flex items-center justify-between">
                    <p className="text-[17px] font-medium">{m.name}</p>
                    {m.featured && <span className="rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-medium backdrop-blur">Most common</span>}
                  </div>
                  <p className="mt-6 text-[42px] leading-none font-medium tracking-[-0.045em]">{m.price}</p>
                  <p className={`mt-2 text-[14px] ${m.featured ? "text-white/70" : "text-muted"}`}>{m.cadence}</p>
                  <p className={`mt-5 text-[15px] leading-relaxed ${m.featured ? "text-white/80" : "text-muted"}`}>{m.body}</p>
                  <ul className="mt-6 flex-1 space-y-3 text-[14.5px]">
                    {m.points.map((p) => (
                      <li key={p} className="flex gap-2.5">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={m.featured ? "#e3a6d6" : "var(--accent)"} strokeWidth="2.2" strokeLinecap="round" className="mt-0.5 shrink-0" aria-hidden="true">
                          <path d="M5 12.5l4.5 4.5L19 7.5" />
                        </svg>
                        {p}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={site.calendly}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-8 rounded-xl px-5 py-3 text-center text-[15px] font-medium transition-colors ${
                      m.featured ? "bg-white text-[#241025] hover:bg-white/90" : "border border-line hover:bg-surface-2"
                    }`}
                  >
                    {m.cta}
                  </a>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </Block>

      {/* ───────────── FAQ ───────────── */}
      <Block>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <Head
            eyebrow="FAQ"
            title={
              <>
                You have questions. <span className="text-muted">We have answers.</span>
              </>
            }
          />
          <FadeUp delay={0.2} y={40}>
            <FaqList items={homeFaqs} />
          </FadeUp>
        </div>
      </Block>

      {/* ───────────── CTA on landscape ───────────── */}
      <section className="px-5 pt-6 pb-24 sm:px-10">
        <FadeUp delay={0.1}>
          <div className="relative mx-auto max-w-[1120px] overflow-hidden rounded-2xl px-7 py-20 text-white sm:px-14 sm:py-24">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/hero-dusk.jpg" alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover object-[50%_55%]" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/25 to-transparent" />
            <div className="relative max-w-[560px]">
              <h2 className="text-[36px] leading-[1.05] font-medium tracking-[-0.04em] sm:text-[52px]">
                Your next big move starts with a <span className="accent-serif">conversation.</span>
              </h2>
              <p className="mt-5 text-[17px] text-white/75">Book a free 30-minute call. You’ll leave with a clear next step, whether or not we work together.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={site.calendly} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-[15px] font-medium text-[#241025]">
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
    </>
  );
}
