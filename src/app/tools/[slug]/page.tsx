import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ToolCard } from "@/components/blocks";
import { Icon } from "@/components/Icon";
import { FadeUp, MountFade, WordsReveal } from "@/components/motion";
import { RiseIn } from "@/components/motion2";
import { ToolRenderer } from "@/components/tools/ToolRenderer";
import { Block, Crumbs, GlassPill, Img, LandscapeCta } from "@/components/page";
import { getTool, tools } from "@/content/tools";

export function generateStaticParams() {
  return tools.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const t = getTool(slug);
  return t ? { title: `${t.name} (Free)`, description: t.description } : {};
}

const bg: [string, string][] = [
  ["/images/hero-dusk.jpg", "45% 60%"],
  ["/images/panel-dusk.jpg", "50% 50%"],
  ["/images/portrait-dusk.jpg", "50% 40%"],
];

export default async function ToolPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const t = getTool(slug);
  if (!t) notFound();
  const idx = tools.findIndex((x) => x.slug === t.slug);
  const others = tools.filter((x) => x.slug !== t.slug).slice(0, 3);
  const [src, pos] = bg[idx % bg.length];

  return (
    <>
      {/* ───── HERO on landscape; the tool panel rises over it ───── */}
      <section className="px-3 pt-24 sm:px-5 sm:pt-28">
        <div className="relative mx-auto max-w-[1240px] overflow-hidden rounded-2xl px-6 pt-10 pb-44 text-white sm:px-12 sm:pt-14 sm:pb-52">
          <div className="absolute inset-0">
            <Img src={src} position={pos} />
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-[#140b15]/55 via-[#140b15]/35 to-[#140b15]/70" />
          <div className="relative">
            <MountFade delay={0.05}>
              <Crumbs light items={[{ label: "Business Tools", href: "/tools" }, { label: t.name }]} />
            </MountFade>
            <div className="mt-12 grid items-end gap-8 lg:grid-cols-[1.3fr_1fr]">
              <div>
                <MountFade delay={0.1}>
                  <GlassPill>
                    <Icon name={t.icon} className="h-4 w-4" /> Free tool · 0{idx + 1} of 0{tools.length}
                  </GlassPill>
                </MountFade>
                <h1 className="mt-6 text-[42px] leading-[1] font-medium tracking-[-0.05em] sm:text-[68px]">
                  <WordsReveal text={t.name} />
                </h1>
              </div>
              <MountFade delay={0.4}>
                <p className="text-[16px] leading-relaxed text-white/80">{t.description}</p>
                <p className="mt-4 inline-flex items-center gap-2 text-[13px] text-white/65">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                    <rect x="4" y="11" width="16" height="10" rx="2" />
                    <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                  </svg>
                  Runs in your browser. Nothing is stored.
                </p>
              </MountFade>
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 -mt-32 px-5 sm:-mt-40 sm:px-10">
        <RiseIn className="mx-auto max-w-[1160px] rounded-[22px] border border-line bg-bg p-3 shadow-[0_40px_100px_-60px_rgba(20,11,21,0.7)] sm:p-5">
          <ToolRenderer slug={t.slug} />
        </RiseIn>
      </section>

      <Block>
        <div className="flex items-end justify-between gap-4">
          <p className="text-[12px] tracking-[0.14em] text-muted uppercase">More free tools</p>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {others.map((o, i) => (
            <FadeUp key={o.slug} delay={0.1 + i * 0.1}>
              <ToolCard slug={o.slug} />
            </FadeUp>
          ))}
        </div>
      </Block>

      <LandscapeCta title={<>Turn these numbers into an <span className="accent-serif">investor-ready model.</span></>} lead="We build scenario-based financial models, business plans and pitch decks that hold up to investor scrutiny. Start with a free 30-minute call." />
    </>
  );
}
