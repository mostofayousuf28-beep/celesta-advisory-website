import type { Metadata } from "next";
import { Eyebrow } from "@/components/ui";
import { FaqList } from "@/components/blocks";
import { ContactForm } from "@/components/ContactForm";
import { Icon } from "@/components/Icon";
import { FadeUp, MountFade } from "@/components/motion";
import { MaskReveal, PopStagger, RiseIn, RotatingWord, ScrollLine } from "@/components/motion2";
import { Block, Crumbs, Head } from "@/components/page";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Book a free 30-minute consultation or send Celesta Advisory a message. Gulshan, Dhaka.",
};

export default function ContactPage() {
  const rows = [
    { icon: "mail", k: "Email", v: site.email, href: `mailto:${site.email}` },
    { icon: "calendar", k: "Free 30-min call", v: "Pick a slot on Calendly", href: site.calendly, ext: true },
    { icon: "pin", k: "Office", v: site.addressShort },
  ];
  return (
    <>
      <section className="px-5 pt-32 sm:px-10 sm:pt-40">
        <div className="mx-auto grid max-w-[1120px] gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <div>
            <MountFade delay={0.05}>
              <Crumbs items={[{ label: "Contact" }]} />
            </MountFade>
            <MountFade delay={0.15}>
              <h1 className="mt-8 text-[50px] leading-[0.98] font-medium tracking-[-0.05em] sm:text-[78px]">
                Let’s talk about your next{" "}
                <RotatingWord words={["move.", "raise.", "launch.", "scale.", "decision."]} className="accent-serif text-accent" />
              </h1>
            </MountFade>
            <MountFade delay={0.35}>
              <p className="mt-7 max-w-[460px] text-[17px] leading-relaxed text-muted">
                Tell us what’s on the table. An advisor reads every message and replies within one business day. No sales team, no obligation.
              </p>
            </MountFade>
            <ul className="mt-10 border-t border-line">
              {rows.map((r, i) => (
                <MountFade key={r.k} delay={0.5 + i * 0.1}>
                  <li className="border-b border-line">
                    {r.href ? (
                      <a href={r.href} {...(r.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="group flex items-center gap-4 py-5">
                        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-surface-2 text-accent transition-colors group-hover:bg-accent group-hover:text-on-accent">
                          <Icon name={r.icon} className="h-[18px] w-[18px]" />
                        </span>
                        <span>
                          <span className="block text-[11.5px] tracking-[0.12em] text-muted uppercase">{r.k}</span>
                          <span className="text-[16.5px] group-hover:text-accent">{r.v}</span>
                        </span>
                        <Icon name="arrow" className="ml-auto h-4 w-4 -rotate-45 text-muted transition-transform group-hover:rotate-0" strokeWidth={2} />
                      </a>
                    ) : (
                      <div className="flex items-center gap-4 py-5">
                        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-surface-2 text-accent">
                          <Icon name={r.icon} className="h-[18px] w-[18px]" />
                        </span>
                        <span>
                          <span className="block text-[11.5px] tracking-[0.12em] text-muted uppercase">{r.k}</span>
                          <span className="text-[16.5px]">{r.v}</span>
                        </span>
                      </div>
                    )}
                  </li>
                </MountFade>
              ))}
            </ul>
            <MountFade delay={0.85} className="mt-8 flex gap-2">
              {[
                ["LinkedIn", site.linkedin],
                ["Facebook", site.facebook],
              ].map(([l, h]) => (
                <a key={l} href={h} target="_blank" rel="noopener noreferrer" className="rounded-full border border-line px-4 py-2 text-[14px] hover:bg-surface-2">
                  {l}
                </a>
              ))}
            </MountFade>
          </div>

          <RiseIn delay={0.3}>
            <div className="rounded-2xl border border-line bg-surface p-7 shadow-[0_40px_90px_-60px_var(--accent)] sm:p-10">
              <h2 className="text-[26px] font-medium tracking-[-0.03em]">Start a conversation</h2>
              <p className="mt-1.5 mb-7 text-[14.5px] text-muted">A few details help us bring the right advisor to the first call.</p>
              <ContactForm />
            </div>
          </RiseIn>
        </div>
      </section>

      {/* ───── WHAT HAPPENS NEXT ───── */}
      <section className="px-3 pt-24 pb-6 sm:px-5 sm:pt-32">
        <FadeUp delay={0.1}>
          <div className="relative mx-auto max-w-[1240px] overflow-hidden rounded-2xl bg-[#140b15] px-7 py-16 text-white sm:px-14 sm:py-20">
            <div aria-hidden="true" className="absolute -top-28 right-0 h-[420px] w-[520px] rounded-full bg-[#993b86] opacity-40 blur-[120px]" />
            <div className="relative grid gap-6 lg:grid-cols-[1.3fr_1fr] lg:items-end">
              <div>
                <Eyebrow className="border-white/15 bg-white/5 text-white/70">After you write</Eyebrow>
                <h2 className="mt-5 text-[38px] leading-[1.04] font-medium tracking-[-0.04em] sm:text-[54px]">
                  What happens <span className="accent-serif">next.</span>
                </h2>
              </div>
              <p className="text-[16px] leading-relaxed text-white/65">No pitch decks, no pressure. A clear path from your message to a proposal you can say yes or no to.</p>
            </div>
            <ScrollLine className="relative mt-14 h-px w-full !bg-white/15" />
            <PopStagger className="relative mt-8 grid gap-8 md:grid-cols-3">
              {[
                ["mail", "Within 1 day", "An advisor replies", "We read your note and come back with a few questions, or a time to talk."],
                ["calendar", "Week 1", "30-minute intro call", "A focused conversation about the challenge, the stakes and what success looks like."],
                ["flow", "Week 2", "A clear proposal", "Scope, team, timeline and fee on one page. Take it or leave it."],
              ].map(([ic, when, t, d], i) => (
                <div key={t}>
                  <div className="flex items-center gap-3">
                    <span className={`flex h-11 w-11 items-center justify-center rounded-full ${i === 0 ? "bg-white text-[#993b86]" : "bg-white/10 text-white"}`}>
                      <Icon name={ic} className="h-[18px] w-[18px]" />
                    </span>
                    <span className="text-[12px] tracking-[0.12em] text-white/55 uppercase">
                      0{i + 1} · {when}
                    </span>
                  </div>
                  <h3 className="mt-6 text-[24px] font-medium tracking-[-0.025em]">{t}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-white/65">{d}</p>
                </div>
              ))}
            </PopStagger>
          </div>
        </FadeUp>
      </section>

      {/* ───── MAP + FAQ ───── */}
      <Block>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <Head eyebrow="Visit us" title={<>Gulshan, <span className="accent-serif">Dhaka.</span></>} lead={site.address} />
            <MaskReveal from="left" delay={0.2} className="mt-8 rounded-2xl border border-line">
              <iframe
                title="Celesta Advisory office map"
                src="https://www.google.com/maps?q=House%2011B%2C%20Road%2030%2C%20Gulshan%2C%20Dhaka%201212&output=embed"
                className="h-[320px] w-full grayscale-[40%]"
                loading="lazy"
              />
            </MaskReveal>
          </div>
          <FadeUp delay={0.2} y={40} className="lg:pt-16">
            <FaqList
              items={[
                { q: "What happens on the free call?", a: "We listen first: your goals, constraints and timeline. Then we tell you honestly what we’d do, and whether we’re the right fit." },
                { q: "How fast do you reply to messages?", a: "Usually within one business day (Sunday to Thursday, Dhaka time)." },
                { q: "Can we meet in person?", a: "Yes. Our office is in Gulshan, Dhaka. Mention it in your message and we’ll set up a time." },
                { q: "Do you sign NDAs?", a: "Yes. Most of our engagements are under NDA, and we’re happy to sign one before you share details." },
              ]}
            />
          </FadeUp>
        </div>
      </Block>
    </>
  );
}
