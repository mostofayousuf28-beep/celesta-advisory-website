import type { Metadata } from "next";
import { Button, Card, Initials, PageHero, Section, SectionHead } from "@/components/ui";
import { CtaBand, TestimonialsBlock, TrianglePattern } from "@/components/blocks";
import { Reveal } from "@/components/Reveal";
import { CountUp } from "@/components/CountUp";
import { LogoMark } from "@/components/Logo";
import { values } from "@/content/services";
import { team, advisors, stats } from "@/content/company";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "Celesta Advisory, formerly Ontik Advisory, is a Dhaka-based strategy and advisory firm. Meet the team, our values and how we work.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Celesta"
        title={
          <>
            We don’t just advise. We <span className="accent-serif text-accent">co-create.</span>
          </>
        }
        lead="Celesta is a hands-on advisory partner for startups and organisations, from fundraising and product planning to strategy, operations and financial planning. We bring clarity to uncertain decisions and turn vision into a structured plan."
      >
        <Button href={site.calendly} external arrow>
          Meet the team on a call
        </Button>
      </PageHero>

      {/* Story */}
      <Section className="pt-0 sm:pt-0">
        <Reveal>
          <div className="relative overflow-hidden rounded-[28px] bg-[#1a0b1b] p-8 text-white sm:p-14">
            <TrianglePattern className="absolute inset-y-0 right-0 h-full w-1/2 opacity-[0.12]" />
            <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-[#993b86] opacity-50 blur-[100px]" aria-hidden="true" />
            <div className="relative grid gap-10 lg:grid-cols-2">
              <div>
                <p className="text-[13px] tracking-[0.1em] text-white/60 uppercase">Our story</p>
                <h2 className="mt-5 text-[34px] leading-[1.08] font-medium tracking-[-0.035em] sm:text-[46px]">
                  Ontik Advisory has evolved into <span className="accent-serif">Celesta.</span>
                </h2>
                <p className="mt-6 text-[17px] leading-relaxed text-white/75">Same team. Same commitment. A name that says what we do.</p>
              </div>
              <div className="space-y-5 text-[16px] leading-relaxed text-white/75">
                <p>
                  We started as Ontik Advisory, helping founders in Bangladesh get ready for investors. Over three years the work grew: from pitch decks and
                  financial models to operations, outsourced finance, digital transformation and research for public institutions.
                </p>
                <p>
                  <strong className="font-medium text-white">Celesta</strong> means clarity and elevation. The triangle in our mark stands for direction,
                  because businesses rarely fail for lack of effort. They fail for lack of direction.
                </p>
                <p>That is what we bring to every engagement: direction before execution.</p>
              </div>
            </div>
          </div>
        </Reveal>
      </Section>

      {/* Stats */}
      <Section className="pt-0 sm:pt-0">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((s) => (
            <Card key={s.label} className="p-6">
              <p className="text-[40px] leading-none font-medium tracking-[-0.04em]">
                <CountUp to={s.value} prefix={s.prefix} suffix={s.suffix} decimals={s.decimals ?? 0} />
              </p>
              <p className="mt-3 text-[14.5px] text-muted">{s.label}</p>
            </Card>
          ))}
        </div>
      </Section>

      {/* Mission / vision */}
      <Section>
        <div className="grid gap-4 md:grid-cols-2">
          <Card className="p-8 sm:p-10">
            <p className="text-[13px] tracking-[0.1em] text-accent uppercase">Mission</p>
            <p className="mt-5 text-[24px] leading-snug font-medium tracking-[-0.02em]">
              To give every business we work with the clarity, structure and confidence to make its next big decision well.
            </p>
          </Card>
          <Card className="p-8 sm:p-10">
            <p className="text-[13px] tracking-[0.1em] text-accent uppercase">Vision</p>
            <p className="mt-5 text-[24px] leading-snug font-medium tracking-[-0.02em]">
              A generation of Bangladeshi businesses that are investor-ready, well-run and built to compete globally.
            </p>
          </Card>
        </div>
      </Section>

      {/* Values */}
      <Section>
        <SectionHead
          eyebrow="Values"
          title={
            <>
              How we show <span className="accent-serif">up.</span>
            </>
          }
        />
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 60}>
              <Card className="h-full p-7">
                <LogoMark className="h-6 w-6" />
                <h3 className="mt-8 text-[21px] font-medium tracking-[-0.02em]">{v.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{v.body}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Team */}
      <Section>
        <SectionHead
          eyebrow="Core team"
          title={
            <>
              The people you’ll <span className="accent-serif">work with.</span>
            </>
          }
        />
        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
          {team.map((m, i) => (
            <Reveal key={m.name} delay={i * 50}>
              <Card className="h-full p-6">
                <Initials name={m.name} className="h-16 w-16 text-[20px]" />
                <p className="mt-6 text-[16px] font-medium">{m.name}</p>
                <p className="mt-1 text-[14px] text-muted">{m.role}</p>
              </Card>
            </Reveal>
          ))}
        </div>
        <div className="mt-14">
          <p className="text-[13px] tracking-[0.1em] text-muted uppercase">Advisors</p>
          <div className="mt-5 flex flex-wrap gap-3">
            {advisors.map((a) => (
              <span key={a} className="inline-flex items-center gap-3 rounded-full border border-line bg-surface/80 py-1.5 pr-4 pl-1.5 backdrop-blur">
                <Initials name={a} className="h-8 w-8 text-[12px]" />
                <span className="text-[15px]">{a}</span>
              </span>
            ))}
          </div>
        </div>
      </Section>

      <TestimonialsBlock />

      {/* Office */}
      <Section>
        <Card className="grid gap-8 p-8 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="text-[13px] tracking-[0.1em] text-muted uppercase">Visit us</p>
            <p className="mt-4 text-[26px] leading-snug font-medium tracking-[-0.025em]">{site.address}</p>
            <a href={`mailto:${site.email}`} className="mt-3 inline-block text-[16px] text-accent hover:underline">
              {site.email}
            </a>
          </div>
          <Button href="/contact" variant="outline" arrow>
            Get directions
          </Button>
        </Card>
      </Section>

      <CtaBand />
    </>
  );
}
