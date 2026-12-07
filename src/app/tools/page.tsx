import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { FadeUp, MountFade, WordsReveal } from "@/components/motion";
import { Spotlight } from "@/components/motion2";
import { ModelMock, RunwayMock } from "@/components/Mocks";
import { Block, Crumbs, Head, Img, LandscapeCta } from "@/components/page";
import { tools } from "@/content/tools";

export const metadata: Metadata = {
  title: "Free Business Tools",
  description:
    "Six free tools for founders and finance leads: P&L, cash flow, valuation, balance sheet, resource planning and startup ideas. No sign-up.",
};

/* Small hand-drawn visuals so every card shows what the tool produces */
function Visual({ slug }: { slug: string }) {
  const stroke = "var(--accent)";
  switch (slug) {
    case "cash-flow-forecaster":
      return (
        <svg viewBox="0 0 200 70" className="h-full w-full" aria-hidden="true">
          <path
            d="M0 20 C30 22 40 40 70 46 S120 60 140 42 S180 18 200 14"
            fill="none"
            stroke={stroke}
            strokeWidth="2.5"
          />
          <path
            d="M0 20 C30 22 40 40 70 46 S120 60 140 42 S180 18 200 14 V70 H0Z"
            fill={stroke}
            opacity="0.12"
          />
          <circle cx="112" cy="56" r="4" fill={stroke} />
          <line
            x1="0"
            y1="58"
            x2="200"
            y2="58"
            stroke="currentColor"
            strokeDasharray="3 4"
            opacity="0.25"
          />
        </svg>
      );
    case "valuation-calculator":
      return (
        <svg viewBox="0 0 200 70" className="h-full w-full" aria-hidden="true">
          <rect
            x="10"
            y="26"
            width="180"
            height="14"
            rx="7"
            fill="currentColor"
            opacity="0.08"
          />
          <rect
            x="58"
            y="26"
            width="92"
            height="14"
            rx="7"
            fill={stroke}
            opacity="0.85"
          />
          <circle
            cx="104"
            cy="33"
            r="9"
            fill="var(--surface)"
            stroke={stroke}
            strokeWidth="3"
          />
          <text x="58" y="60" fontSize="10" fill="currentColor" opacity="0.5">
            low
          </text>
          <text x="134" y="60" fontSize="10" fill="currentColor" opacity="0.5">
            high
          </text>
        </svg>
      );
    case "balance-sheet-generator":
      return (
        <svg viewBox="0 0 200 70" className="h-full w-full" aria-hidden="true">
          <line
            x1="100"
            y1="12"
            x2="100"
            y2="60"
            stroke="currentColor"
            opacity="0.3"
            strokeWidth="2"
          />
          <line
            x1="40"
            y1="22"
            x2="160"
            y2="22"
            stroke={stroke}
            strokeWidth="2.5"
          />
          <path d="M100 6 l6 8 h-12z" fill={stroke} />
          <rect
            x="22"
            y="28"
            width="36"
            height="22"
            rx="4"
            fill={stroke}
            opacity="0.8"
          />
          <rect
            x="142"
            y="28"
            width="36"
            height="22"
            rx="4"
            fill={stroke}
            opacity="0.35"
          />
          <rect
            x="70"
            y="58"
            width="60"
            height="5"
            rx="2.5"
            fill="currentColor"
            opacity="0.2"
          />
        </svg>
      );
    case "resource-planner":
      return (
        <svg viewBox="0 0 200 70" className="h-full w-full" aria-hidden="true">
          {[0, 1, 2, 3].map((r) => (
            <rect
              key={r}
              x={10 + r * 30}
              y={8 + r * 15}
              width={180 - r * 30}
              height="10"
              rx="5"
              fill={stroke}
              opacity={0.85 - r * 0.18}
            />
          ))}
        </svg>
      );
    case "startup-idea-generator":
      return (
        <svg viewBox="0 0 200 70" className="h-full w-full" aria-hidden="true">
          {[
            [12, 10, 70],
            [92, 10, 96],
            [12, 38, 104],
            [126, 38, 62],
          ].map(([x, y, w], i) => (
            <rect
              key={i}
              x={x}
              y={y}
              width={w}
              height="22"
              rx="11"
              fill={stroke}
              opacity={i === 1 ? 0.85 : 0.18}
            />
          ))}
        </svg>
      );
    default:
      return null;
  }
}

export default function ToolsPage() {
  const featured = tools.find((t) => t.slug === "pl-calculator")!;
  const rest = tools.filter((t) => t.slug !== featured.slug);

  return (
    <>
      <section className="px-5 pt-32 sm:px-10 sm:pt-40">
        <div className="mx-auto max-w-[1120px]">
          <MountFade delay={0.05}>
            <Crumbs items={[{ label: "Business Tools" }]} />
          </MountFade>
          <div className="mt-8 grid items-end gap-8 lg:grid-cols-[1.4fr_1fr]">
            <h1 className="text-[46px] leading-[0.98] font-medium tracking-[-0.05em] sm:text-[84px]">
              <WordsReveal
                text="Run the numbers before you run the"
                accent="business."
              />
            </h1>
            <MountFade delay={0.5} className="space-y-4">
              <p className="text-[16.5px] leading-relaxed text-muted">
                Six free tools our advisors built for founders and finance
                leads.
              </p>
              <div className="flex flex-wrap gap-2 text-[13px]">
                {[
                  "No sign-up",
                  "Runs in your browser",
                  "Nothing is stored",
                ].map((x) => (
                  <span
                    key={x}
                    className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface/70 px-3 py-1.5 backdrop-blur"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    {x}
                  </span>
                ))}
              </div>
            </MountFade>
          </div>
        </div>
      </section>

      {/* ───── BENTO: hover a card and a glow follows your cursor ───── */}
      <Block className="pt-14 sm:pt-16">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <FadeUp delay={0.1} className="md:col-span-2 lg:row-span-2">
            <Spotlight className="h-full rounded-2xl border border-line bg-surface/80 backdrop-blur-sm">
              <Link
                href={`/tools/${featured.slug}`}
                className="flex h-full flex-col p-3"
              >
                <div className="relative min-h-[300px] flex-1 overflow-hidden rounded-[12px] lg:min-h-[460px]">
                  <Img src="/images/hero-dusk.jpg" position="45% 60%" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent" />
                  <div className="absolute inset-0 flex items-center justify-center gap-4 p-5">
                    <ModelMock />
                    <div className="hidden sm:block">
                      <RunwayMock />
                    </div>
                  </div>
                  <span className="absolute top-4 left-4 rounded-full bg-white px-3 py-1 text-[12px] font-medium text-[#241025]">
                    Most used
                  </span>
                </div>
                <div className="flex items-end justify-between gap-4 px-3 pt-5 pb-3">
                  <div>
                    <h2 className="text-[26px] font-medium tracking-[-0.03em]">
                      {featured.name}
                    </h2>
                    <p className="mt-1.5 text-[15px] text-muted">
                      {featured.short}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {featured.outputs.map((o) => (
                        <span
                          key={o}
                          className="rounded-full bg-surface-2 px-3 py-1 text-[12.5px]"
                        >
                          {o}
                        </span>
                      ))}
                    </div>
                  </div>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent text-on-accent transition-transform group-hover:-rotate-45">
                    <Icon name="arrow" className="h-4 w-4" strokeWidth={2} />
                  </span>
                </div>
              </Link>
            </Spotlight>
          </FadeUp>
          {rest.map((t, i) => (
            <FadeUp key={t.slug} delay={0.15 + i * 0.08} className="h-full">
              <Spotlight className="h-full rounded-2xl border border-line bg-surface/80 backdrop-blur-sm">
                <Link
                  href={`/tools/${t.slug}`}
                  className="flex h-full flex-col p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent">
                      <Icon name={t.icon} className="h-5 w-5" />
                    </span>
                    <span className="text-[12px] text-muted tnum">
                      0{i + 2}
                    </span>
                  </div>
                  <div className="mt-6 h-[70px] text-fg">
                    <Visual slug={t.slug} />
                  </div>
                  <h2 className="mt-6 text-[19px] font-medium tracking-[-0.02em]">
                    {t.name}
                  </h2>
                  <p className="mt-1.5 flex-1 text-[14.5px] leading-relaxed text-muted">
                    {t.short}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-medium text-accent">
                    Open tool{" "}
                    <Icon
                      name="arrow"
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      strokeWidth={2}
                    />
                  </span>
                </Link>
              </Spotlight>
            </FadeUp>
          ))}
        </div>
      </Block>

      <Block className="pt-6 sm:pt-8">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:items-center">
          <Head
            eyebrow="Then what?"
            title={
              <>
                A tool gives you a number.{" "}
                <span className="accent-serif">We give it meaning.</span>
              </>
            }
          />
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              ["01", "Run the tool", "Play with your own numbers, privately."],
              ["02", "Book 30 minutes", "Walk an advisor through the result."],
              ["03", "Get a real model", "Scenario-based and investor-ready."],
            ].map(([n, t, d], i) => (
              <FadeUp key={n} delay={0.15 + i * 0.12}>
                <div className="h-full rounded-2xl border border-line bg-surface/80 p-5 backdrop-blur-sm">
                  <p className="font-serif text-[30px] leading-none italic text-accent">
                    {n}
                  </p>
                  <p className="mt-5 text-[16px] font-medium">{t}</p>
                  <p className="mt-1 text-[14px] text-muted">{d}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </Block>

      <LandscapeCta
        title={
          <>
            Turn these numbers into an{" "}
            <span className="accent-serif">investor-ready model.</span>
          </>
        }
      />
    </>
  );
}
