import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container, Eyebrow, Section } from "@/components/ui";
import { CtaBand, ToolCard } from "@/components/blocks";
import { Icon } from "@/components/Icon";
import { ToolRenderer } from "@/components/tools/ToolRenderer";
import { getTool, tools } from "@/content/tools";

export function generateStaticParams() {
  return tools.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const t = getTool(slug);
  return t ? { title: `${t.name} (Free)`, description: t.description } : {};
}

export default async function ToolPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const t = getTool(slug);
  if (!t) notFound();
  const others = tools.filter((x) => x.slug !== t.slug).slice(0, 3);

  return (
    <>
      <section className="relative pt-32 pb-8 sm:pt-40">
        <Container>
          <Link href="/tools" className="inline-flex items-center gap-1.5 text-[14px] text-muted hover:text-fg">
            <Icon name="arrow" className="h-4 w-4 rotate-180" strokeWidth={2} /> All tools
          </Link>
          <div className="mt-6 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-[720px]">
              <Eyebrow>Free tool</Eyebrow>
              <h1 className="mt-5 text-[40px] leading-[1.02] font-medium tracking-[-0.045em] sm:text-[56px]">{t.name}</h1>
              <p className="mt-4 text-[17px] leading-relaxed text-muted">{t.description}</p>
            </div>
            <p className="inline-flex items-center gap-2 text-[13px] text-muted">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <rect x="4" y="11" width="16" height="10" rx="2" />
                <path d="M8 11V7a4 4 0 0 1 8 0v4" />
              </svg>
              Runs in your browser. Nothing is stored.
            </p>
          </div>
        </Container>
      </section>
      <Section className="pt-4 sm:pt-6">
        <ToolRenderer slug={t.slug} />
      </Section>
      <Section className="pt-0 sm:pt-0">
        <p className="text-[13px] tracking-[0.1em] text-muted uppercase">More free tools</p>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {others.map((o) => (
            <ToolCard key={o.slug} slug={o.slug} />
          ))}
        </div>
      </Section>
      <CtaBand
        title={
          <>
            Turn these numbers into an <span className="accent-serif">investor-ready model.</span>
          </>
        }
        lead="We build scenario-based financial models, business plans and pitch decks that hold up to investor scrutiny. Start with a free 30-minute call."
      />
    </>
  );
}
