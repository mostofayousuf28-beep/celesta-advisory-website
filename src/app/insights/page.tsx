import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { Newsletter } from "@/components/Newsletter";
import { InsightsGrid } from "@/components/InsightsGrid";
import { FadeUp, MountFade, WordsReveal } from "@/components/motion";
import { MaskReveal } from "@/components/motion2";
import { Block, Crumbs, Img } from "@/components/page";
import { posts, formatDate } from "@/content/posts";

export const metadata: Metadata = {
  title: "Insights",
  description: "Field notes on fundraising, finance and strategy from the Celesta Advisory team.",
};

export default function InsightsPage() {
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  const latest = sorted[0];

  return (
    <>
      <section className="px-5 pt-32 sm:px-10 sm:pt-40">
        <div className="mx-auto max-w-[1120px]">
          <MountFade delay={0.05}>
            <Crumbs items={[{ label: "Insights" }]} />
          </MountFade>
          <div className="mt-8 grid items-end gap-8 border-b border-line pb-12 lg:grid-cols-[1.4fr_1fr]">
            <h1 className="text-[48px] leading-[0.98] font-medium tracking-[-0.05em] sm:text-[88px]">
              <WordsReveal text="Thinking from the" accent="field." />
            </h1>
            <MountFade delay={0.5}>
              <p className="text-[16.5px] leading-relaxed text-muted">Field notes on fundraising, finance and strategy, written by the advisors who do the work.</p>
            </MountFade>
          </div>
        </div>
      </section>

      {/* ───── LATEST: image wipes up, card slides in ───── */}
      <Block className="pt-12 sm:pt-14">
        <Link href={`/insights/${latest.slug}`} className="group grid gap-3 rounded-2xl border border-line bg-surface/80 p-3 backdrop-blur-sm lg:grid-cols-[1.15fr_1fr]">
          <MaskReveal from="bottom" onMount delay={0.5} className="relative min-h-[300px] rounded-[12px] lg:min-h-[440px]">
            <div className="relative h-full w-full">
              <Img src="/images/hero-dusk.jpg" position="40% 60%" className="transition-transform duration-[1.4s] group-hover:scale-105" />
              <span className="absolute top-4 left-4 rounded-full border border-white/20 bg-black/25 px-3 py-1 text-[12px] text-white backdrop-blur">{latest.category}</span>
            </div>
          </MaskReveal>
          <div className="flex flex-col justify-between p-5 sm:p-8">
            <MountFade delay={0.7} className="flex items-center gap-3 text-[13px] text-muted">
              <span className="rounded-full bg-accent px-2.5 py-0.5 text-[11.5px] font-medium text-on-accent">Latest</span>
              {formatDate(latest.date)}
            </MountFade>
            <MountFade delay={0.8}>
              <h2 className="mt-10 text-[30px] leading-[1.08] font-medium tracking-[-0.035em] sm:text-[40px]">{latest.title}</h2>
              <p className="mt-4 text-[16px] leading-relaxed text-muted">{latest.excerpt}</p>
            </MountFade>
            <MountFade delay={0.9} className="mt-10 flex items-center justify-between">
              <span className="inline-flex items-center gap-2 rounded-xl bg-[#241025] py-2 pr-2 pl-5 text-[14.5px] font-medium text-white dark:bg-white dark:text-[#241025]">
                Read article
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-white transition-transform group-hover:-rotate-45">
                  <Icon name="arrow" className="h-4 w-4" strokeWidth={2} />
                </span>
              </span>
              <span className="text-[13px] text-muted">{latest.readTime}</span>
            </MountFade>
          </div>
        </Link>
      </Block>

      <Block className="pt-6 sm:pt-8">
        <FadeUp delay={0.1}>
          <InsightsGrid posts={sorted} />
        </FadeUp>
      </Block>

      <section className="px-3 pt-4 pb-24 sm:px-5">
        <FadeUp delay={0.1} className="mx-auto max-w-[1240px]">
          <Newsletter dark />
        </FadeUp>
      </section>
    </>
  );
}
