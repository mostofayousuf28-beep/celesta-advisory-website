import Link from "next/link";
import { Button, Card, Container, Initials, SectionHead, Section } from "./ui";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";
import { site } from "@/lib/site";
import { testimonials } from "@/content/company";
import { tools } from "@/content/tools";
import { LogoMark } from "./Logo";

export function CtaBand({
  title = (
    <>
      Your next big move starts with a <span className="accent-serif">conversation.</span>
    </>
  ),
  lead = "Book a free 30-minute call with our advisory team. Bring the question that's keeping you up at night. You'll leave with a clear next step.",
}: {
  title?: React.ReactNode;
  lead?: string;
}) {
  return (
    <section className="relative py-20 sm:py-24">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-[28px] bg-[#1a0b1b] px-7 py-16 text-white sm:px-14 sm:py-20">
            <div aria-hidden="true" className="absolute inset-0">
              <div className="absolute -top-24 -left-20 h-[420px] w-[420px] rounded-full bg-[#993b86] opacity-60 blur-[110px]" />
              <div className="absolute -right-24 -bottom-32 h-[460px] w-[460px] rounded-full bg-[#531f55] opacity-80 blur-[110px]" />
              <TrianglePattern className="absolute top-0 right-0 h-full w-[55%] opacity-[0.16]" />
            </div>
            <div className="relative max-w-[640px]">
              <h2 className="text-[36px] leading-[1.05] font-medium tracking-[-0.04em] text-balance sm:text-[52px]">{title}</h2>
              <p className="mt-5 text-[17px] leading-relaxed text-white/75">{lead}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={site.calendly}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-[15px] font-medium text-[#241025] transition-transform hover:-translate-y-0.5"
                >
                  Book a free consultation
                  <Icon name="arrow" className="h-4 w-4" strokeWidth={2} />
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center rounded-xl border border-white/25 px-5 py-3 text-[15px] font-medium text-white transition-colors hover:bg-white/10"
                >
                  Send us a message
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

export function TrianglePattern({ className = "" }: { className?: string }) {
  // The brand's geometric triangle pattern.
  const cells = [];
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 10; c++) {
      const x = c * 40 + (r % 2 ? 20 : 0);
      const y = r * 36;
      const up = (r + c) % 2 === 0;
      const shade = [0.15, 0.35, 0.6, 0.9][(r * 3 + c * 7) % 4];
      cells.push(
        <path
          key={`${r}-${c}`}
          d={up ? `M${x} ${y + 34} L${x + 20} ${y} L${x + 40} ${y + 34} Z` : `M${x} ${y} L${x + 40} ${y} L${x + 20} ${y + 34} Z`}
          fill="#efe7f0"
          opacity={shade}
        />,
      );
    }
  }
  return (
    <svg viewBox="0 0 400 288" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
      {cells}
    </svg>
  );
}

export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-line rounded-2xl border border-line bg-surface/80 backdrop-blur-sm">
      {items.map((f, i) => (
        <details key={i} className="group px-6 py-5 sm:px-7" open={i === 0}>
          <summary className="flex cursor-pointer items-center justify-between gap-6 text-[17px] font-medium">
            {f.q}
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line text-muted transition-transform group-open:rotate-45">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M12 5v14M5 12h14" />
              </svg>
            </span>
          </summary>
          <p className="mt-3 max-w-[720px] text-[15.5px] leading-relaxed text-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function TestimonialsBlock() {
  return (
    <Section>
      <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <SectionHead
          eyebrow="Client words"
          title={
            <>
              Your growth, our <span className="accent-serif">commitment.</span>
            </>
          }
        />
        <a
          href="https://www.google.com/search?q=Celesta+Advisory+Dhaka"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 self-start rounded-2xl border border-line bg-surface/80 px-5 py-3 backdrop-blur lg:self-auto"
        >
          <span className="text-[30px] leading-none font-medium tnum">{site.googleRating}</span>
          <span>
            <span className="flex text-accent">
              {Array.from({ length: 5 }).map((_, i) => (
                <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9L12 3z" />
                </svg>
              ))}
            </span>
            <span className="text-[13px] text-muted">Rated on Google</span>
          </span>
        </a>
      </div>
      <div className="mt-12 grid gap-4 md:grid-cols-2">
        {testimonials.map((t, i) => (
          <Reveal key={t.name} delay={i * 80}>
            <Card className="flex h-full flex-col justify-between p-8 sm:p-10">
              <Icon name="quote" className="h-8 w-8 text-accent" strokeWidth={2} />
              <blockquote className="mt-6 text-[22px] leading-[1.35] tracking-[-0.015em] text-fg sm:text-[26px]">“{t.quote}”</blockquote>
              <div className="mt-8 flex items-center gap-3">
                <Initials name={t.name} className="h-11 w-11 text-[14px]" />
                <div>
                  <p className="text-[15px] font-medium">{t.name}</p>
                  <p className="text-[14px] text-muted">
                    {t.role}, {t.company}
                  </p>
                </div>
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function ToolCard({ slug, className = "" }: { slug: string; className?: string }) {
  const t = tools.find((x) => x.slug === slug)!;
  return (
    <Link
      href={`/tools/${t.slug}`}
      className={`group flex h-full flex-col rounded-2xl border border-line bg-surface/80 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 ${className}`}
    >
      <div className="flex items-center justify-between">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-soft text-accent">
          <Icon name={t.icon} className="h-5 w-5" />
        </span>
        <span className="rounded-full border border-line px-2.5 py-1 text-[11px] font-medium tracking-[0.06em] text-muted uppercase">Free</span>
      </div>
      <h3 className="mt-6 text-[19px] font-medium tracking-[-0.02em]">{t.name}</h3>
      <p className="mt-2 flex-1 text-[15px] leading-relaxed text-muted">{t.short}</p>
      <span className="mt-6 inline-flex items-center gap-1.5 text-[14px] font-medium text-accent">
        Open tool
        <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" strokeWidth={2} />
      </span>
    </Link>
  );
}

export function MiniLogoDivider() {
  return (
    <div className="flex items-center justify-center gap-4 py-2" aria-hidden="true">
      <span className="h-px w-16 bg-line" />
      <LogoMark className="h-4 w-4" />
      <span className="h-px w-16 bg-line" />
    </div>
  );
}

export { Button };
