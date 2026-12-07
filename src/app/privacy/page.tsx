import type { Metadata } from "next";
import { MountFade, WordsReveal } from "@/components/motion";
import { Block, Crumbs } from "@/components/page";
import { PrivacyToc } from "@/components/PrivacyToc";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy Policy" };

const sections = [
  {
    h: "Information we collect",
    p: "When you contact us, book a consultation or subscribe to our newsletter, we receive the details you choose to share, such as your name, email address, company and message. Our website may also collect basic, anonymous usage data (pages visited, device type) to help us improve it.",
  },
  {
    h: "Business tools",
    p: "Our business tools run entirely in your browser. The numbers you enter are not sent to our servers or stored by us.",
  },
  {
    h: "How we use information",
    p: "We use your information to respond to enquiries, deliver services you request, send newsletters you have subscribed to and improve our website. We do not sell your personal information.",
  },
  {
    h: "Third-party services",
    p: "We use trusted third parties such as Calendly for scheduling and email providers for communication. Their own privacy policies apply to the information they process.",
  },
  {
    h: "Confidentiality",
    p: "Client information shared during an engagement is treated as confidential and used only for the purpose of that engagement.",
  },
  {
    h: "Your choices",
    p: `You can ask us to access, correct or delete your personal information, or unsubscribe from emails at any time, by writing to ${site.email}.`,
  },
  {
    h: "Changes",
    p: "We may update this policy from time to time. The latest version will always be on this page.",
  },
];

export default function PrivacyPage() {
  const all = [...sections, { h: "Contact", p: `Questions about this policy? Email ${site.email} or write to us at ${site.address}.` }];
  return (
    <>
      <section className="px-5 pt-32 sm:px-10 sm:pt-40">
        <div className="mx-auto max-w-[1120px] border-b border-line pb-12">
          <MountFade delay={0.05}>
            <Crumbs items={[{ label: "Privacy Policy" }]} />
          </MountFade>
          <h1 className="mt-8 text-[48px] leading-[0.98] font-medium tracking-[-0.05em] sm:text-[84px]">
            <WordsReveal text="Your data," accent="handled with care." />
          </h1>
          <MountFade delay={0.5}>
            <p className="mt-6 text-[15px] text-muted">Last updated: December 2026</p>
          </MountFade>
        </div>
      </section>
      <Block className="pt-12 sm:pt-14">
        <div className="grid gap-12 lg:grid-cols-[260px_1fr]">
          <PrivacyToc items={all.map((x) => x.h)} />
          <div className="prose-celesta max-w-[720px]">
            <p>
              Celesta Advisory (“Celesta”, “we”) respects your privacy. This policy explains what information we collect through {site.url.replace("https://", "")} and how we use it.
            </p>
            {all.map((x, i) => (
              <section key={x.h} id={`s${i}`} className="scroll-mt-28">
                <h2>{x.h}</h2>
                <p>{x.p}</p>
              </section>
            ))}
          </div>
        </div>
      </Block>
    </>
  );
}
