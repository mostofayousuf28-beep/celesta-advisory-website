import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Section, Check } from "@/components/ui";
import { CtaBand } from "@/components/blocks";
import { Reveal } from "@/components/Reveal";
import { Icon } from "@/components/Icon";
import { tools } from "@/content/tools";

export const metadata: Metadata = {
  title: "Free Business Tools",
  description: "Six free tools for founders and finance leads: startup idea generator, balance sheet, cash flow forecast, valuation, resource planner and P&L calculator.",
};

export default function ToolsPage() {
  return (
    <>
      <PageHero
        eyebrow="Free business tools"
        title={
          <>
            Run the numbers before you <span className="accent-serif text-accent">run the business.</span>
          </>
        }
        lead="Six free tools built by our advisory team. They run instantly in your browser: no sign-up, no email gate, and nothing you type is stored."
      >
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-[14.5px] text-muted">
          {["100% free", "No sign-up", "BDT or USD", "Private by design"].map((x) => (
            <span key={x} className="inline-flex items-center gap-2">
              <Check /> {x}
            </span>
          ))}
        </div>
      </PageHero>

      <Section className="pt-0 sm:pt-0">
        <div className="grid gap-4 md:grid-cols-2">
          {tools.map((t, i) => (
            <Reveal key={t.slug} delay={i * 50}>
              <Link
                href={`/tools/${t.slug}`}
                className="group flex h-full flex-col rounded-2xl border border-line bg-surface/80 p-7 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 sm:p-8"
              >
                <div className="flex items-start justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-soft text-accent">
                    <Icon name={t.icon} className="h-6 w-6" />
                  </span>
                  <span className="text-[13px] text-muted tnum">0{i + 1}</span>
                </div>
                <h2 className="mt-7 text-[24px] font-medium tracking-[-0.025em]">{t.name}</h2>
                <p className="mt-2.5 flex-1 text-[15.5px] leading-relaxed text-muted">{t.description}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {t.outputs.map((o) => (
                    <span key={o} className="rounded-lg bg-surface-2 px-2.5 py-1 text-[12.5px]">
                      {o}
                    </span>
                  ))}
                </div>
                <span className="mt-7 inline-flex items-center gap-1.5 text-[15px] font-medium text-accent">
                  Open tool <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" strokeWidth={2} />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>
      <CtaBand
        title={
          <>
            Numbers look off? Let’s <span className="accent-serif">talk them through.</span>
          </>
        }
        lead="Our advisors can review your results with you on a free 30-minute call and turn them into a proper financial model."
      />
    </>
  );
}
