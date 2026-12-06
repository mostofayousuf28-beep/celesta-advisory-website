import type { Metadata } from "next";
import { Container, Eyebrow } from "@/components/ui";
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
  return (
    <section className="pt-36 pb-24 sm:pt-44">
      <Container>
        <div className="mx-auto max-w-[740px]">
          <Eyebrow>Legal</Eyebrow>
          <h1 className="mt-6 text-[44px] leading-none font-medium tracking-[-0.045em] sm:text-[60px]">Privacy Policy</h1>
          <p className="mt-5 text-[15px] text-muted">Last updated: December 2026</p>
          <div className="prose-celesta mt-10">
            <p>
              Celesta Advisory (“Celesta”, “we”) respects your privacy. This policy explains what information we collect through {site.url.replace("https://", "")} and how we
              use it.
            </p>
            {sections.map((s) => (
              <div key={s.h}>
                <h2>{s.h}</h2>
                <p>{s.p}</p>
              </div>
            ))}
            <h2>Contact</h2>
            <p>
              Questions about this policy? Email <strong>{site.email}</strong> or write to us at {site.address}.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
