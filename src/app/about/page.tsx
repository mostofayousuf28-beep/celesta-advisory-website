import type { Metadata } from "next";
import { Eyebrow } from "@/components/ui";
import { FaqList } from "@/components/blocks";
import { CountUp } from "@/components/CountUp";
import { LogoMark } from "@/components/Logo";
import { FadeUp, MountFade } from "@/components/motion";
import { CharsUp, MaskReveal, PopStagger, ScrollHighlight, ScrollLine } from "@/components/motion2";
import { Block, Crumbs, GlassPill, Head, Img, LandscapeCta } from "@/components/page";
import { values } from "@/content/services";
import { team, advisors, stats } from "@/content/company";

export const metadata: Metadata = {
  title: "About",
  description: "Celesta Advisory, formerly Ontik Advisory, is a Dhaka-based strategy and advisory firm. Meet the team, our values and how we work.",
};

const milestones = [
  { y: "2023", t: "Ontik Advisory begins", d: "Helping Bangladeshi founders get ready for investors." },
  { y: "2024", t: "Beyond the pitch deck", d: "Operations, outsourced finance and Virtual CFO work." },
  { y: "2025", t: "Tipsoi to Accelerating Asia", d: "$100K raised through the 2025 cohort." },
  { y: "2026", t: "Ontik becomes Celesta", d: "40+ businesses advised. Same team, new name." },
];

const crops = ["35% 60%", "55% 45%", "70% 55%", "25% 50%", "60% 70%"];

export default function AboutPage() {
  return (
    <>
      {/* ───── HERO: split card + landscape that wipes open ───── */}
      <section className="px-3 pt-24 sm:px-5 sm:pt-28">
        <div className="mx-auto grid max-w-[1240px] gap-3 lg:grid-cols-[1.05fr_1fr]">
          <div className="flex flex-col justify-between rounded-2xl border border-line bg-surface/80 p-7 backdrop-blur-sm sm:p-12 lg:min-h-[620px]">
            <MountFade delay={0.05}>
              <Crumbs items={[{ label: "About" }]} />
            </MountFade>
            <div className="mt-16 lg:mt-0">
              <h1 className="text-[48px] leading-[0.98] font-medium tracking-[-0.05em] sm:text-[80px]">
                <CharsUp text="Direction," />
                <br />
                <CharsUp text="by" accent="design." delay={0.3} />
              </h1>
              <MountFade delay={0.7}>
                <p className="mt-7 max-w-[460px] text-[17px] leading-relaxed text-muted">
                  We’re a hands-on advisory partner for startups and organisations. We don’t hand over a report and leave. We co-create the plan and stay for the
                  work.
                </p>
              </MountFade>
            </div>
            <MountFade delay={0.9} className="mt-12 grid grid-cols-3 gap-4 border-t border-line pt-6">
              {[
                ["40+", "Businesses advised"],
                ["$350K+", "Raised by clients"],
                ["3 yrs", "Same core team"],
              ].map(([v, l]) => (
                <div key={l}>
                  <p className="text-[24px] font-medium tracking-[-0.03em] tnum sm:text-[28px]">{v}</p>
                  <p className="mt-1 text-[12.5px] text-muted">{l}</p>
                </div>
              ))}
            </MountFade>
          </div>
          <MaskReveal from="right" onMount delay={0.2} className="relative min-h-[420px] rounded-2xl lg:min-h-[620px]">
            <div className="relative h-full w-full">
              <Img src="/images/portrait-dusk.jpg" position="50% 40%" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5">
                <GlassPill>
                  <LogoMark className="h-4 w-4" /> Formerly Ontik Advisory
                </GlassPill>
              </div>
            </div>
          </MaskReveal>
        </div>
      </section>

      {/* ───── STORY: words light up while scrolling ───── */}
      <Block className="pt-28 sm:pt-36">
        <div className="grid gap-8 border-t border-line pt-10 lg:grid-cols-[220px_1fr]">
          <p className="text-[12px] tracking-[0.14em] text-muted uppercase">(01) Our story</p>
          <ScrollHighlight
            className="text-[26px] leading-[1.25] font-medium tracking-[-0.03em] sm:text-[38px]"
            text="We started as Ontik Advisory, helping founders get ready for investors. The work grew into operations, finance, data and research for public institutions. Celesta means clarity and elevation, and the triangle in our mark is direction, because businesses rarely fail for lack of effort. They fail for lack of direction."
          />
        </div>

        {/* timeline with a line that fills as you scroll */}
        <div className="mt-20">
          <ScrollLine className="h-px w-full" />
          <div className="mt-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {milestones.map((m, i) => (
              <FadeUp key={m.y} delay={0.1 + i * 0.12}>
                <span className={`block h-2.5 w-2.5 rounded-full ${i === milestones.length - 1 ? "border-2 border-accent" : "bg-accent"}`} />
                <p className={`mt-5 text-[52px] leading-none font-medium tracking-[-0.05em] tnum ${i === milestones.length - 1 ? "" : "text-muted/60"}`}>{m.y}</p>
                <p className="mt-4 text-[15px] font-medium">{m.t}</p>
                <p className="mt-1.5 text-[14px] leading-relaxed text-muted">{m.d}</p>
              </FadeUp>
            ))}
          </div>
        </div>
      </Block>

      {/* ───── MISSION / VISION on landscape ───── */}
      <Block className="pt-4 sm:pt-6">
        <div className="grid gap-3 md:grid-cols-2">
          {[
            ["Mission", "To give every business we work with the clarity, structure and confidence to make its next big decision well.", "/images/hero-dusk.jpg", "30% 55%"],
            ["Vision", "A generation of Bangladeshi businesses that are investor-ready, well-run and built to compete globally.", "/images/panel-dusk.jpg", "60% 50%"],
          ].map(([k, v, src, pos], i) => (
            <MaskReveal key={k} from={i ? "right" : "left"} delay={0.1 + i * 0.15} className="rounded-2xl">
              <div className="relative flex min-h-[340px] flex-col justify-end p-8 text-white sm:p-10">
                <div className="absolute inset-0">
                  <Img src={src} position={pos} />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a0b1b]/85 via-[#1a0b1b]/35 to-transparent" />
                <div className="relative">
                  <p className="text-[12px] tracking-[0.14em] text-white/70 uppercase">{k}</p>
                  <p className="mt-4 text-[24px] leading-snug font-medium tracking-[-0.02em] sm:text-[27px]">{v}</p>
                </div>
              </div>
            </MaskReveal>
          ))}
        </div>
      </Block>

      {/* ───── VALUES: big numbered rows ───── */}
      <Block>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Head
              eyebrow="(02) Values"
              title={
                <>
                  How we show <span className="accent-serif">up.</span>
                </>
              }
              lead="Four promises that shape every engagement, from the first call to the last deliverable."
            />
          </div>
          <ul className="border-t border-line">
            {values.map((v, i) => (
              <FadeUp key={v.title} as="li" delay={0.1} y={24}>
                <div className="group grid grid-cols-[56px_1fr] items-baseline gap-4 border-b border-line py-8 transition-colors hover:bg-surface/50 sm:grid-cols-[90px_1fr_1.2fr] sm:px-3">
                  <span className="font-serif text-[34px] leading-none italic text-accent transition-transform duration-500 group-hover:translate-x-1.5">0{i + 1}</span>
                  <h3 className="text-[26px] font-medium tracking-[-0.03em] sm:text-[30px]">{v.title}</h3>
                  <p className="col-start-2 text-[15px] leading-relaxed text-muted sm:col-start-3">{v.body}</p>
                </div>
              </FadeUp>
            ))}
          </ul>
        </div>
      </Block>

      {/* ───── TEAM: cards pop in one by one ───── */}
      <Block>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Head
            eyebrow="(03) Core team"
            title={
              <>
                The people you’ll <span className="accent-serif">work with.</span>
              </>
            }
          />
          <FadeUp delay={0.3}>
            <p className="max-w-[340px] text-[15px] leading-relaxed text-muted">Senior advisors lead every engagement personally. No hand-offs to a junior bench.</p>
          </FadeUp>
        </div>
        <PopStagger className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
          {team.map((p, i) => {
            const initials = p.name
              .split(" ")
              .map((s) => s[0])
              .join("")
              .slice(0, 2);
            return (
              <div key={p.name} className="group">
                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
                  <Img src={i % 2 ? "/images/portrait-dusk.jpg" : "/images/hero-dusk.jpg"} position={crops[i]} className="transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-[#1a0b1b]/35 transition-colors duration-500 group-hover:bg-[#1a0b1b]/10" />
                  <span className="absolute inset-0 flex items-center justify-center text-[40px] font-medium tracking-[-0.04em] text-white/90">{initials}</span>
                </div>
                <p className="mt-3 text-[15.5px] font-medium">{p.name}</p>
                <p className="text-[13px] text-muted">{p.role}</p>
              </div>
            );
          })}
        </PopStagger>
      </Block>

      {/* ───── STATS + ADVISORS (dark band) ───── */}
      <section className="px-3 py-10 sm:px-5">
        <FadeUp delay={0.1}>
          <div className="relative mx-auto max-w-[1240px] overflow-hidden rounded-2xl bg-[#140b15] px-7 py-16 text-white sm:px-14 sm:py-20">
            <div aria-hidden="true" className="absolute -top-32 -right-24 h-[460px] w-[460px] rounded-full bg-[#993b86] opacity-40 blur-[120px]" />
            <div className="relative grid gap-12 lg:grid-cols-[1fr_1.2fr]">
              <div>
                <Eyebrow className="border-white/15 bg-white/5 text-white/70">(04) Advisory board</Eyebrow>
                <h2 className="mt-5 text-[34px] leading-[1.06] font-medium tracking-[-0.04em] sm:text-[46px]">
                  Experience on <span className="accent-serif">call.</span>
                </h2>
                <p className="mt-4 max-w-[380px] text-[16px] leading-relaxed text-white/65">Industry advisors who pressure-test our recommendations before they reach you.</p>
                <ul className="mt-8 space-y-0 border-t border-white/10">
                  {advisors.map((a) => (
                    <li key={a} className="flex items-center justify-between border-b border-white/10 py-3.5 text-[15.5px]">
                      {a}
                      <LogoMark className="h-3.5 w-3.5 opacity-60" />
                    </li>
                  ))}
                </ul>
              </div>
              <div className="grid grid-cols-2 gap-3 self-end">
                {stats.map((s) => (
                  <div key={s.label} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur">
                    <p className="text-[38px] leading-none font-medium tracking-[-0.045em] sm:text-[46px]">
                      <CountUp to={s.value} prefix={s.prefix} suffix={s.suffix} decimals={s.decimals ?? 0} />
                    </p>
                    <p className="mt-3 text-[14px] text-white/75">{s.label}</p>
                    <p className="mt-1 text-[12.5px] text-white/45">{s.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </FadeUp>
      </section>

      <Block>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <Head eyebrow="FAQ" title={<>About working <span className="accent-serif">with us.</span></>} />
          <FadeUp delay={0.2} y={40}>
            <FaqList
              items={[
                { q: "Why the new name?", a: "Ontik Advisory grew beyond fundraising into operations, finance, data and public-sector research. Celesta says what we bring to all of it: clarity and direction." },
                { q: "Is it the same team?", a: "Yes. The same people, the same clients and the same way of working. Only the name and the look have changed." },
                { q: "Where are you based?", a: "Gulshan, Dhaka. We work with clients across Bangladesh and with founders raising from investors abroad." },
              ]}
            />
          </FadeUp>
        </div>
      </Block>

      <LandscapeCta image="/images/portrait-dusk.jpg" position="50% 45%" title={<>Meet the team on a <span className="accent-serif">call.</span></>} />
    </>
  );
}
