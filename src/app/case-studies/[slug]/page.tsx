import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Button, Card, Check, Container, Eyebrow, Section } from "@/components/ui";
import { CtaBand, TrianglePattern } from "@/components/blocks";
import { Reveal } from "@/components/Reveal";
import { Icon } from "@/components/Icon";
import { caseStudies, getCaseStudy } from "@/content/caseStudies";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = getCaseStudy(slug);
  return c ? { title: c.title, description: c.summary } : {};
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = getCaseStudy(slug);
  if (!c) notFound();
  const next = caseStudies[(caseStudies.indexOf(c) + 1) % caseStudies.length];

  return (
    <>
      <section className="relative pt-36 pb-12 sm:pt-44">
        <Container>
          <Link href="/case-studies" className="inline-flex items-center gap-1.5 text-[14px] text-muted hover:text-fg">
            <Icon name="arrow" className="h-4 w-4 rotate-180" strokeWidth={2} /> All case studies
          </Link>
          <div className="mt-8 max-w-[860px]">
            <Eyebrow>{c.client}</Eyebrow>
            <h1 className="mt-6 text-[40px] leading-[1.04] font-medium tracking-[-0.045em] text-balance sm:text-[60px]">{c.title}</h1>
            <p className="mt-6 max-w-[640px] text-[18px] leading-relaxed text-muted">{c.summary}</p>
          </div>
          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-4">
            {[
              ["Client", c.client],
              ["Sector", c.sector],
              ["Service", c.service],
              ["Duration", c.duration],
            ].map(([k, v]) => (
              <div key={k} className="bg-surface/90 p-5 backdrop-blur">
                <p className="text-[12.5px] tracking-[0.08em] text-muted uppercase">{k}</p>
                <p className="mt-2 text-[15.5px] font-medium">{v}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <Section className="pt-6 sm:pt-6">
        <div className="relative overflow-hidden rounded-[28px] bg-[#1a0b1b] p-10 text-white sm:p-14">
          <TrianglePattern className="absolute inset-y-0 right-0 h-full w-[60%] opacity-[0.12]" />
          <div className="absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-[#993b86] opacity-60 blur-[100px]" aria-hidden="true" />
          <p className="relative text-[13px] tracking-[0.1em] text-white/60 uppercase">Headline result</p>
          <p className="relative mt-4 text-[80px] leading-none font-medium tracking-[-0.05em] tnum sm:text-[120px]">{c.headline.value}</p>
          <p className="relative mt-4 text-[18px] text-white/80">{c.headline.label}</p>
        </div>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-[13px] tracking-[0.1em] text-accent uppercase">The challenge</p>
            <h2 className="mt-4 text-[32px] leading-tight font-medium tracking-[-0.035em]">Where they started</h2>
          </div>
          <p className="text-[18px] leading-relaxed text-muted">{c.challenge}</p>
        </div>
      </Section>

      <Section>
        <p className="text-[13px] tracking-[0.1em] text-accent uppercase">Our approach</p>
        <h2 className="mt-4 text-[32px] leading-tight font-medium tracking-[-0.035em]">What we did together</h2>
        <ol className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {c.approach.map((a, i) => (
            <Reveal as="li" key={a.title} delay={i * 50}>
              <Card className="h-full p-7">
                <span className="text-[13px] font-medium text-accent tnum">Step {i + 1}</span>
                <h3 className="mt-4 text-[19px] font-medium tracking-[-0.02em]">{a.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{a.body}</p>
              </Card>
            </Reveal>
          ))}
        </ol>
      </Section>

      <Section>
        <div className="grid gap-4 lg:grid-cols-2">
          <Card className="p-8 sm:p-10">
            <p className="text-[13px] tracking-[0.1em] text-muted uppercase">Deliverables</p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              {c.deliverables.map((d) => (
                <span key={d} className="rounded-xl border border-line bg-surface-2 px-4 py-2.5 text-[14.5px]">
                  {d}
                </span>
              ))}
            </div>
          </Card>
          <Card className="p-8 sm:p-10">
            <p className="text-[13px] tracking-[0.1em] text-muted uppercase">Results</p>
            <ul className="mt-6 space-y-4">
              {c.results.map((r) => (
                <li key={r} className="flex gap-3 text-[16px]">
                  <Check className="mt-1" />
                  {r}
                </li>
              ))}
            </ul>
          </Card>
        </div>
        <Reveal className="mt-14">
          <p className="mx-auto max-w-[820px] text-center text-[28px] leading-snug font-medium tracking-[-0.03em] text-balance sm:text-[36px]">
            <span className="accent-serif text-accent">“</span>
            {c.takeaway}
            <span className="accent-serif text-accent">”</span>
          </p>
        </Reveal>
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          <Button href={site.calendly} external arrow>
            Get investor-ready
          </Button>
          <Button href={`/case-studies/${next.slug}`} variant="outline">
            Next: {next.client}
          </Button>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
