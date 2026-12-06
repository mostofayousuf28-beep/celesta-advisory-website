import Link from "next/link";
import type { Metadata } from "next";
import { Button, Card, PageHero, Section, SectionHead } from "@/components/ui";
import { CtaBand, FaqList } from "@/components/blocks";
import { Reveal } from "@/components/Reveal";
import { Icon } from "@/components/Icon";
import { services, processSteps } from "@/content/services";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description: "Strategy, fundraising, operations, financial planning and digital transformation advisory for startups, SMEs, enterprises and public institutions.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={
          <>
            End-to-end strategy & advisory <span className="accent-serif text-accent">solutions.</span>
          </>
        }
        lead="Think of us as an extended advisory team across strategy, operations, financial planning and digital transformation, shaped to the stage your organisation is at."
      >
        <Button href={site.calendly} external arrow>
          Book a free consultation
        </Button>
        <Button href="/case-studies" variant="outline">
          See results
        </Button>
      </PageHero>

      <Section className="pt-0 sm:pt-0">
        <div className="space-y-4">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={i * 50}>
              <Card className="grid gap-8 p-7 sm:p-10 lg:grid-cols-[1fr_1.2fr]">
                <div>
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-soft text-accent">
                    <Icon name={s.icon} className="h-6 w-6" />
                  </span>
                  <h2 className="mt-6 text-[30px] leading-tight font-medium tracking-[-0.03em]">{s.name}</h2>
                  <p className="mt-3 text-[16px] leading-relaxed text-muted">{s.audience}</p>
                  <Button href={`/services/${s.slug}`} arrow className="mt-7">
                    Explore {s.name.split(" ")[0]}
                  </Button>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  {s.offerings.map((o) => (
                    <Link key={o.title} href={`/services/${s.slug}#offerings`} className="rounded-xl border border-line bg-surface-2/60 p-5 transition-colors hover:border-accent/40">
                      <p className="text-[16px] font-medium">{o.title}</p>
                      <p className="mt-2 text-[14px] leading-relaxed text-muted">{o.body}</p>
                    </Link>
                  ))}
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHead
          eyebrow="Process"
          title={
            <>
              One clear way of <span className="accent-serif">working.</span>
            </>
          }
        />
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((p, i) => (
            <Reveal key={p.n} delay={i * 60}>
              <Card className="h-full p-7">
                <span className="text-[36px] font-medium tracking-[-0.04em] text-accent tnum">{p.n}</span>
                <h3 className="mt-6 text-[19px] font-medium">{p.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{p.body}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <SectionHead eyebrow="FAQ" title="Before you book." />
          <FaqList
            items={[
              { q: "Which service is right for us?", a: "Start with the audience page that matches your organisation. If you're unsure, book the free call and we'll point you to the right starting point, even if it isn't us." },
              { q: "Can services be combined?", a: "Yes. Many clients combine, for example, fundraising support with a Virtual CFO, or process design with outsourced bookkeeping." },
              { q: "How are projects priced?", a: "Projects are scoped and quoted after the assessment step, so you know the deliverables, timeline and fee before work starts." },
              { q: "Do you work outside Bangladesh?", a: "Our team is in Dhaka, and we regularly prepare clients for international investors, partners and markets." },
            ]}
          />
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
