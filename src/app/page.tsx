import Link from "next/link";
import { Button, Card, Container, Initials, Section, SectionHead, Check } from "@/components/ui";
import { CtaBand, FaqList, TestimonialsBlock, ToolCard, TrianglePattern } from "@/components/blocks";
import { HeroVisual } from "@/components/HeroVisual";
import { Reveal } from "@/components/Reveal";
import { CountUp } from "@/components/CountUp";
import { Icon } from "@/components/Icon";
import { site } from "@/lib/site";
import { services, capabilities, processSteps } from "@/content/services";
import { stats, clients, homeFaqs, engagementModels, team } from "@/content/company";
import { caseStudies } from "@/content/caseStudies";
import { tools } from "@/content/tools";
import { posts, formatDate } from "@/content/posts";

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative pt-36 pb-10 sm:pt-44">
        <Container className="text-center">
          <Reveal>
            <a
              href={site.calendly}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 py-1 pr-3 pl-1 text-[13px] text-muted backdrop-blur transition-colors hover:text-fg"
            >
              <span className="rounded-full bg-accent px-2.5 py-0.5 text-[12px] font-medium text-on-accent">New</span>
              Ontik Advisory is now Celesta. Same team, same commitment.
            </a>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mx-auto mt-7 max-w-[900px] text-[46px] leading-[1] font-medium tracking-[-0.05em] text-balance sm:text-[76px]">
              Strategic advisory for businesses at every <span className="accent-serif text-accent">stage.</span>
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mx-auto mt-6 max-w-[600px] text-[18px] leading-relaxed text-pretty text-muted">
              We help startups, SMEs, enterprises and public institutions turn uncertainty into direction through research, financial advisory and
              digital transformation.
            </p>
          </Reveal>
          <Reveal delay={240} className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Button href={site.calendly} external arrow>
              Book a free 30-min call
            </Button>
            <Button href="/services" variant="outline">
              Explore services
            </Button>
          </Reveal>
          <Reveal delay={300} className="mt-6 flex items-center justify-center gap-2 text-[14px] text-muted">
            <span className="flex text-accent">
              {Array.from({ length: 5 }).map((_, i) => (
                <Icon key={i} name="star" className="h-3.5 w-3.5 fill-current" />
              ))}
            </span>
            <span>
              <strong className="font-medium text-fg">{site.googleRating}</strong> on Google · 40+ businesses advised
            </span>
          </Reveal>
          <HeroVisual />
        </Container>
      </section>

      {/* CLIENTS */}
      <section className="relative pt-4 pb-16">
        <Container>
          <p className="text-center text-[13px] tracking-[0.12em] text-muted uppercase">Trusted by founders and teams at</p>
          <div className="marquee mt-7 overflow-hidden">
            <div className="marquee__track gap-14 pr-14">
              {[...clients, ...clients].map((c, i) => (
                <span key={i} className="text-[24px] font-medium tracking-[-0.03em] whitespace-nowrap text-muted/70">
                  {c}
                </span>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* STATS */}
      <Section className="pt-8 sm:pt-10">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-surface/90 p-6 backdrop-blur sm:p-8">
              <p className="text-[32px] leading-none font-medium tracking-[-0.04em] sm:text-[44px] lg:text-[54px]">
                <CountUp to={s.value} prefix={s.prefix} suffix={s.suffix} decimals={s.decimals ?? 0} />
              </p>
              <p className="mt-4 text-[15px] font-medium">{s.label}</p>
              <p className="mt-1 text-[13.5px] leading-snug text-muted">{s.note}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* STATEMENT */}
      <section className="relative py-16 sm:py-24">
        <Container>
          <Reveal>
            <p className="mx-auto max-w-[960px] text-center text-[30px] leading-[1.18] font-medium tracking-[-0.035em] text-balance sm:text-[48px]">
              Businesses don’t fail due to lack of effort. They fail due to lack of <span className="accent-serif text-accent">direction.</span>
            </p>
            <p className="mx-auto mt-7 max-w-[560px] text-center text-[17px] leading-relaxed text-muted">
              Celesta means clarity and elevation. The triangle in our mark is direction. That is the job: structured analysis and practical
              execution guidance for the decisions that matter most.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* WHO WE SERVE */}
      <Section id="services">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHead
            eyebrow="Who we serve"
            title={
              <>
                End-to-end advisory, shaped to your <span className="accent-serif">stage.</span>
              </>
            }
            lead="An extended advisory team across strategy, operations, financial planning and digital transformation."
          />
          <Button href="/services" variant="outline" arrow>
            All services
          </Button>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={i * 60}>
              <Link
                href={`/services/${s.slug}`}
                className="group flex h-full flex-col rounded-2xl border border-line bg-surface/80 p-7 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 sm:p-8"
              >
                <div className="flex items-start justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-soft text-accent">
                    <Icon name={s.icon} className="h-6 w-6" />
                  </span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-muted transition-all group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent">
                    <Icon name="arrow" className="h-4 w-4 -rotate-45" strokeWidth={2} />
                  </span>
                </div>
                <h3 className="mt-8 text-[24px] font-medium tracking-[-0.025em]">{s.name}</h3>
                <p className="mt-3 text-[15.5px] leading-relaxed text-muted">{s.short}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {s.offerings.map((o) => (
                    <span key={o.title} className="rounded-full border border-line px-3 py-1 text-[12.5px] text-muted">
                      {o.title}
                    </span>
                  ))}
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* WHAT WE DO */}
      <Section>
        <SectionHead
          eyebrow="What we do"
          title={
            <>
              Three ways we move a business <span className="accent-serif">forward.</span>
            </>
          }
        />
        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {capabilities.map((c, i) => (
            <Reveal key={c.title} delay={i * 80}>
              <Card className="relative h-full overflow-hidden p-8">
                <span className="text-[13px] font-medium text-accent tnum">0{i + 1}</span>
                <h3 className="mt-10 text-[26px] font-medium tracking-[-0.03em]">{c.title}</h3>
                <p className="mt-3 text-[15.5px] leading-relaxed text-muted">{c.body}</p>
                <div className="mt-7 flex flex-wrap gap-2">
                  {c.tags.map((t) => (
                    <span key={t} className="rounded-lg bg-surface-2 px-2.5 py-1 text-[12.5px] text-fg">
                      {t}
                    </span>
                  ))}
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* PROCESS */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHead
              eyebrow="How we work"
              title={
                <>
                  Strategy that turns into <span className="accent-serif">execution.</span>
                </>
              }
              lead="Every engagement follows the same four steps, so you always know where we are and what comes next."
            />
            <Button href={site.calendly} external arrow className="mt-8">
              Start with a discovery call
            </Button>
          </div>
          <ol className="relative space-y-4">
            {processSteps.map((p, i) => (
              <Reveal as="li" key={p.n} delay={i * 70}>
                <Card className="flex gap-6 p-7">
                  <span className="text-[40px] leading-none font-medium tracking-[-0.04em] text-accent tnum">{p.n}</span>
                  <div>
                    <h3 className="text-[20px] font-medium tracking-[-0.02em]">{p.title}</h3>
                    <p className="mt-2 text-[15.5px] leading-relaxed text-muted">{p.body}</p>
                  </div>
                </Card>
              </Reveal>
            ))}
          </ol>
        </div>
      </Section>

      {/* CASE STUDIES */}
      <Section>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHead
            eyebrow="Results"
            title={
              <>
                From vision to <span className="accent-serif">backing.</span>
              </>
            }
            lead="A few of the founders we've helped get investor-ready, and what happened next."
          />
          <Button href="/case-studies" variant="outline" arrow>
            All case studies
          </Button>
        </div>
        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {caseStudies.map((c, i) => (
            <Reveal key={c.slug} delay={i * 80}>
              <Link
                href={`/case-studies/${c.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface/80 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent/40"
              >
                <div className="relative h-[170px] overflow-hidden bg-[#1a0b1b] p-6 text-white">
                  <TrianglePattern className="absolute inset-0 h-full w-full opacity-[0.12]" />
                  <div className="absolute -right-10 -bottom-16 h-48 w-48 rounded-full bg-[#993b86] opacity-70 blur-3xl" />
                  <p className="relative text-[13px] text-white/70">{c.client}</p>
                  <p className="relative mt-3 text-[48px] leading-none font-medium tracking-[-0.04em] tnum">{c.headline.value}</p>
                  <p className="relative mt-2 text-[13px] text-white/75">{c.headline.label}</p>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-[12.5px] text-muted">{c.sector}</p>
                  <h3 className="mt-2 text-[19px] leading-snug font-medium tracking-[-0.02em]">{c.title}</h3>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-[14px] font-medium text-accent">
                    Read the story <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" strokeWidth={2} />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* TOOLS */}
      <Section id="tools">
        <div className="relative overflow-hidden rounded-[28px] border border-line bg-surface/70 p-7 backdrop-blur-sm sm:p-12">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHead
              eyebrow="Free business tools"
              title={
                <>
                  Run the numbers before you <span className="accent-serif">run the business.</span>
                </>
              }
              lead="Six free tools our team built for founders and finance leads. No sign-up, and nothing you type leaves your browser."
            />
            <Button href="/tools" arrow>
              Open all tools
            </Button>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {tools.map((t, i) => (
              <Reveal key={t.slug} delay={i * 50}>
                <ToolCard slug={t.slug} className="bg-bg/60" />
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* WHY CELESTA */}
      <Section>
        <SectionHead
          align="center"
          eyebrow="Why Celesta"
          title={
            <>
              No gimmicks. Just <span className="accent-serif">clarity.</span>
            </>
          }
          lead="What businesses tell us makes the difference compared with a typical consultancy."
        />
        <Reveal className="mt-12">
          <div className="grid overflow-hidden rounded-2xl border border-line lg:grid-cols-2">
            <div className="bg-surface/60 p-8 backdrop-blur sm:p-10">
              <p className="text-[15px] font-medium text-muted">Typical consultancy</p>
              <ul className="mt-6 space-y-4 text-[15.5px] text-muted">
                {[
                  "Generic frameworks reused across clients",
                  "A report handed over, then gone",
                  "Recommendations without the numbers behind them",
                  "Senior people sell, juniors deliver",
                  "Billed by the hour, not by the outcome",
                ].map((x) => (
                  <li key={x} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-muted/50" />
                    {x}
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative bg-[#1a0b1b] p-8 text-white sm:p-10">
              <div className="absolute -top-20 -right-20 h-72 w-72 rounded-full bg-[#993b86] opacity-50 blur-3xl" aria-hidden="true" />
              <p className="relative text-[15px] font-medium text-white/80">Celesta</p>
              <ul className="relative mt-6 space-y-4 text-[15.5px]">
                {[
                  ["Research-driven", "Every recommendation starts with primary and secondary research."],
                  ["Practical execution", "Plans your team can actually run on Monday."],
                  ["Insight-led decisions", "Models, scenarios and data behind every call."],
                  ["Partner, not vendor", "We co-create with your team and stay through execution."],
                  ["Transparent scope", "Clear deliverables and timelines agreed up front."],
                ].map(([t, d]) => (
                  <li key={t} className="flex gap-3">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#e3a6d6" strokeWidth="2.2" strokeLinecap="round" className="mt-0.5 shrink-0" aria-hidden="true">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                    <span>
                      <strong className="font-medium">{t}.</strong> <span className="text-white/70">{d}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </Section>

      <TestimonialsBlock />

      {/* ENGAGEMENT MODELS */}
      <Section>
        <SectionHead
          align="center"
          eyebrow="Ways to work with us"
          title={
            <>
              Start small. Stay as long as it <span className="accent-serif">helps.</span>
            </>
          }
        />
        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {engagementModels.map((m, i) => (
            <Reveal key={m.name} delay={i * 80}>
              <div
                className={`flex h-full flex-col rounded-2xl border p-8 backdrop-blur-sm ${
                  m.featured ? "border-accent/50 bg-accent-soft shadow-[0_30px_70px_-45px_var(--accent)]" : "border-line bg-surface/80"
                }`}
              >
                <div className="flex items-center justify-between">
                  <p className="text-[17px] font-medium">{m.name}</p>
                  {m.featured && <span className="rounded-full bg-accent px-2.5 py-1 text-[11px] font-medium text-on-accent">Most common</span>}
                </div>
                <p className="mt-6 text-[40px] leading-none font-medium tracking-[-0.04em]">{m.price}</p>
                <p className="mt-2 text-[14px] text-muted">{m.cadence}</p>
                <p className="mt-5 text-[15px] leading-relaxed text-muted">{m.body}</p>
                <ul className="mt-6 flex-1 space-y-3 text-[15px]">
                  {m.points.map((p) => (
                    <li key={p} className="flex gap-2.5">
                      <Check className="mt-0.5" />
                      {p}
                    </li>
                  ))}
                </ul>
                <Button href={site.calendly} external variant={m.featured ? "primary" : "outline"} className="mt-8 w-full">
                  {m.cta}
                </Button>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* TEAM */}
      <Section>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHead
            eyebrow="The team"
            title={
              <>
                The people behind the <span className="accent-serif">direction.</span>
              </>
            }
            lead="Consultants, analysts and a bench of senior advisors, based in Gulshan, Dhaka."
          />
          <Button href="/about" variant="outline" arrow>
            About Celesta
          </Button>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
          {team.map((m, i) => (
            <Reveal key={m.name} delay={i * 50}>
              <Card className="h-full p-6">
                <Initials name={m.name} className="h-14 w-14 text-[18px]" />
                <p className="mt-6 text-[16px] font-medium">{m.name}</p>
                <p className="mt-1 text-[14px] text-muted">{m.role}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* INSIGHTS */}
      <Section>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHead
            eyebrow="Celesta insights"
            title={
              <>
                Notes on raising, running and <span className="accent-serif">growing.</span>
              </>
            }
          />
          <Button href="/insights" variant="outline" arrow>
            All insights
          </Button>
        </div>
        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {posts.map((p, i) => (
            <Reveal key={p.slug} delay={i * 70}>
              <Link href={`/insights/${p.slug}`} className="group flex h-full flex-col rounded-2xl border border-line bg-surface/80 p-7 backdrop-blur-sm transition-all hover:-translate-y-1 hover:border-accent/40">
                <div className="flex items-center gap-3 text-[13px] text-muted">
                  <span className="rounded-full bg-accent-soft px-2.5 py-0.5 font-medium text-accent">{p.category}</span>
                  <span>{formatDate(p.date)}</span>
                </div>
                <h3 className="mt-6 text-[21px] leading-snug font-medium tracking-[-0.02em] group-hover:text-accent">{p.title}</h3>
                <p className="mt-3 flex-1 text-[15px] leading-relaxed text-muted">{p.excerpt}</p>
                <p className="mt-6 text-[13px] text-muted">{p.readTime}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <SectionHead
            eyebrow="FAQ"
            title={
              <>
                Questions, <span className="accent-serif">answered.</span>
              </>
            }
            lead={
              <>
                Something else on your mind? Email{" "}
                <a href={`mailto:${site.email}`} className="text-accent underline-offset-4 hover:underline">
                  {site.email}
                </a>
                .
              </>
            }
          />
          <FaqList items={homeFaqs} />
        </div>
      </Section>

      <CtaBand />
    </>
  );
}

export const dynamic = "force-static";
