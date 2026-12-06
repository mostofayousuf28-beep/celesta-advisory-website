import type { Metadata } from "next";
import { Card, PageHero, Section } from "@/components/ui";
import { FaqList } from "@/components/blocks";
import { ContactForm } from "@/components/ContactForm";
import { Icon } from "@/components/Icon";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Book a free 30-minute consultation or send Celesta Advisory a message. Gulshan, Dhaka.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Let’s talk about your next <span className="accent-serif text-accent">move.</span>
          </>
        }
        lead="Book a free 30-minute consultation, or tell us a bit about what you're working on and we'll get back to you within one business day."
      />
      <Section className="pt-0 sm:pt-0">
        <div className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
          <Card className="p-7 sm:p-10">
            <ContactForm />
          </Card>
          <div className="flex flex-col gap-4">
            <a
              href={site.calendly}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative overflow-hidden rounded-2xl bg-[#1a0b1b] p-8 text-white"
            >
              <div className="absolute -top-16 -right-16 h-60 w-60 rounded-full bg-[#993b86] opacity-60 blur-3xl" aria-hidden="true" />
              <Icon name="calendar" className="relative h-7 w-7 text-[#e3a6d6]" />
              <p className="relative mt-6 text-[24px] leading-tight font-medium tracking-[-0.025em]">Book a free 30-minute consultation</p>
              <p className="relative mt-2 text-[15px] text-white/70">Pick a time that suits you on Calendly.</p>
              <span className="relative mt-6 inline-flex items-center gap-1.5 text-[15px] font-medium">
                Choose a slot <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" strokeWidth={2} />
              </span>
            </a>
            <Card className="p-7">
              <div className="flex gap-4">
                <Icon name="mail" className="h-5 w-5 shrink-0 text-accent" />
                <div>
                  <p className="text-[13px] text-muted">Email</p>
                  <a href={`mailto:${site.email}`} className="text-[16px] font-medium hover:text-accent">
                    {site.email}
                  </a>
                </div>
              </div>
              <div className="mt-6 flex gap-4">
                <Icon name="pin" className="h-5 w-5 shrink-0 text-accent" />
                <div>
                  <p className="text-[13px] text-muted">Office</p>
                  <p className="text-[16px] font-medium">{site.address}</p>
                </div>
              </div>
              <div className="mt-6 flex gap-3">
                <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="rounded-lg border border-line px-3 py-1.5 text-[14px] hover:bg-surface-2">
                  LinkedIn
                </a>
                <a href={site.facebook} target="_blank" rel="noopener noreferrer" className="rounded-lg border border-line px-3 py-1.5 text-[14px] hover:bg-surface-2">
                  Facebook
                </a>
              </div>
            </Card>
          </div>
        </div>
        <div className="mt-4 overflow-hidden rounded-2xl border border-line">
          <iframe
            title="Celesta Advisory office map"
            src="https://www.google.com/maps?q=House%2011B%2C%20Road%2030%2C%20Gulshan%2C%20Dhaka%201212&output=embed"
            className="h-[360px] w-full grayscale-[40%]"
            loading="lazy"
          />
        </div>
      </Section>
      <Section className="pt-0 sm:pt-0">
        <FaqList
          items={[
            { q: "What happens on the free call?", a: "We listen first: your goals, constraints and timeline. Then we tell you honestly what we'd do, and whether we're the right fit." },
            { q: "How fast do you reply to messages?", a: "Usually within one business day (Sunday to Thursday, Dhaka time)." },
            { q: "Can we meet in person?", a: "Yes. Our office is in Gulshan, Dhaka. Mention it in your message and we'll set up a time." },
          ]}
        />
      </Section>
    </>
  );
}
