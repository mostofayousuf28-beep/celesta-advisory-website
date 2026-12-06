import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Button, Card, Check, PageHero, Section, SectionHead } from "@/components/ui";
import { CtaBand, FaqList, TestimonialsBlock, ToolCard } from "@/components/blocks";
import { Reveal } from "@/components/Reveal";
import { Icon } from "@/components/Icon";
import { getService, services, processSteps } from "@/content/services";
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

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const others = services.filter((x) => x.slug !== s.slug);
  const featuredCase = s.slug === "startups-ventures" ? caseStudies[0] : s.slug === "small-medium-businesses" ? caseStudies[1] : caseStudies[2];

  return (
    <>
      <PageHero
        eyebrow={s.name}
        title={
          <>
            {s.heroTitle} <span className="accent-serif text-accent">{s.heroAccent}</span>
          </>
        }
        lead={s.heroLead}
      >
        <Button href={site.calendly} external arrow>
          Book a free consultation
        </Button>
        <Button href="#offerings" variant="outline">
          What we offer
        </Button>
      </PageHero>

      {/* Problems */}
      <Section className="pt-0 sm:pt-0">
        <SectionHead eyebrow="The challenge" title={s.problemsTitle} />
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {s.problems.map((p, i) => (
            <Reveal key={p.title} delay={i * 60}>
              <Card className="h-full p-7">
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-[13px] text-muted tnum">{i + 1}</span>
                <h3 className="mt-6 text-[19px] font-medium tracking-[-0.02em]">{p.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{p.body}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Offerings */}
      <Section id="offerings">
        <SectionHead
          eyebrow="What we offer"
          title={
            <>
              Built for <span className="accent-serif">{s.name.toLowerCase()}.</span>
            </>
          }
          lead={s.audience}
        />
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {s.offerings.map((o, i) => (
            <Reveal key={o.title} delay={i * 60}>
              <Card className="h-full p-8">
                <div className="flex items-center justify-between">
                  <h3 className="text-[24px] font-medium tracking-[-0.025em]">{o.title}</h3>
                  <span className="text-[13px] text-accent tnum">0{i + 1}</span>
                </div>
                <p className="mt-3 text-[15.5px] leading-relaxed text-muted">{o.body}</p>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {o.points.map((pt) => (
                    <li key={pt} className="flex gap-2.5 text-[14.5px]">
                      <Check className="mt-0.5" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Outcomes + deliverables */}
      <Section>
        <div className="grid gap-4 lg:grid-cols-2">
          <Reveal>
            <div className="relative h-full overflow-hidden rounded-2xl bg-[#1a0b1b] p-8 text-white sm:p-10">
              <div className="absolute -top-20 -left-16 h-72 w-72 rounded-full bg-[#993b86] opacity-50 blur-3xl" aria-hidden="true" />
              <p className="relative text-[13px] tracking-[0.1em] text-white/60 uppercase">Outcomes</p>
              <h3 className="relative mt-4 text-[30px] leading-tight font-medium tracking-[-0.03em]">What changes for you</h3>
              <ul className="relative mt-8 space-y-4">
                {s.outcomes.map((o) => (
                  <li key={o} className="flex items-center gap-3 text-[17px]">
                    <span className="h-2 w-2 rounded-full bg-[#e3a6d6]" />
                    {o}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <Card className="h-full p-8 sm:p-10">
              <p className="text-[13px] tracking-[0.1em] text-muted uppercase">Typical deliverables</p>
              <h3 className="mt-4 text-[30px] leading-tight font-medium tracking-[-0.03em]">What you walk away with</h3>
              <div className="mt-8 flex flex-wrap gap-2.5">
                {s.deliverables.map((d) => (
                  <span key={d} className="rounded-xl border border-line bg-surface-2 px-4 py-2.5 text-[14.5px]">
                    {d}
                  </span>
                ))}
              </div>
            </Card>
          </Reveal>
        </div>
      </Section>

      {/* Process */}
      <Section>
        <SectionHead
          eyebrow="How it works"
          title={
            <>
              From first call to <span className="accent-serif">results.</span>
            </>
          }
        />
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((p, i) => (
            <Reveal key={p.n} delay={i * 60}>
              <Card className="h-full p-7">
                <span className="text-[34px] font-medium tracking-[-0.04em] text-accent tnum">{p.n}</span>
                <h3 className="mt-5 text-[18px] font-medium">{p.title}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{p.body}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Featured case */}
      <Section>
        <Reveal>
          <Link href={`/case-studies/${featuredCase.slug}`} className="group grid overflow-hidden rounded-2xl border border-line bg-surface/80 backdrop-blur-sm lg:grid-cols-[0.8fr_1.2fr]">
            <div className="relative bg-[#1a0b1b] p-10 text-white">
              <div className="absolute -right-16 -bottom-20 h-64 w-64 rounded-full bg-[#993b86] opacity-60 blur-3xl" aria-hidden="true" />
              <p className="relative text-[13px] text-white/60">Case study · {featuredCase.client}</p>
              <p className="relative mt-6 text-[64px] leading-none font-medium tracking-[-0.05em] tnum">{featuredCase.headline.value}</p>
              <p className="relative mt-3 text-[15px] text-white/75">{featuredCase.headline.label}</p>
            </div>
            <div className="flex flex-col justify-center p-8 sm:p-10">
              <h3 className="text-[26px] leading-snug font-medium tracking-[-0.025em]">{featuredCase.title}</h3>
              <p className="mt-3 text-[15.5px] leading-relaxed text-muted">{featuredCase.summary}</p>
              <span className="mt-6 inline-flex items-center gap-1.5 text-[15px] font-medium text-accent">
                Read the full story <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" strokeWidth={2} />
              </span>
            </div>
          </Link>
        </Reveal>
      </Section>

      {/* Tools */}
      <Section>
        <SectionHead
          eyebrow="Try it yourself"
          title={
            <>
              Free tools for <span className="accent-serif">this stage.</span>
            </>
          }
        />
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {(toolsFor[s.slug] ?? []).map((t) => (
            <ToolCard key={t} slug={t} />
          ))}
        </div>
      </Section>

      <TestimonialsBlock />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <SectionHead eyebrow="FAQ" title={`${s.name} FAQ`} />
          <FaqList items={s.faqs} />
        </div>
      </Section>

      <Section>
        <p className="text-[13px] tracking-[0.1em] text-muted uppercase">Other services</p>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {others.map((o) => (
            <Link key={o.slug} href={`/services/${o.slug}`} className="group flex items-center justify-between rounded-2xl border border-line bg-surface/80 p-6 backdrop-blur-sm transition-colors hover:border-accent/40">
              <span className="flex items-center gap-3">
                <Icon name={o.icon} className="h-5 w-5 text-accent" />
                <span className="text-[16px] font-medium">{o.name}</span>
              </span>
              <Icon name="arrow" className="h-4 w-4 text-muted transition-transform group-hover:translate-x-0.5" strokeWidth={2} />
            </Link>
          ))}
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
