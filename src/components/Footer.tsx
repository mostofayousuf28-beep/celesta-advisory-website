import Link from "next/link";
import { LogoMark } from "./Logo";
import { WordmarkRise } from "./motion2";
import { site } from "@/lib/site";
import { services } from "@/content/services";
import { tools } from "@/content/tools";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="px-3 pb-3 sm:px-5 sm:pb-5">
      <div className="relative mx-auto max-w-[1240px] overflow-hidden rounded-2xl text-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/panel-dusk.jpg" alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-[50%_70%]" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#140b15]/75 via-[#140b15]/55 to-[#140b15]/80" />
        <div className="relative px-4 pt-4 sm:px-6 sm:pt-6">
          <div className="rounded-2xl border border-white/12 bg-white/[0.06] p-6 backdrop-blur-md sm:p-10">
            <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-5 text-[13px] text-white/60">
              <span>© {year} Celesta Advisory</span>
              <span className="hidden sm:block">Formerly Ontik Advisory</span>
            </div>
            <div className="mt-8 grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
              <div>
                <LogoMark className="h-7 w-7" />
                <p className="mt-4 text-[24px] leading-tight font-medium tracking-[-0.025em] sm:text-[28px]">
                  Direction before <span className="accent-serif">execution.</span>
                </p>
                <div className="mt-5 space-y-1.5 text-[14px] text-white/65">
                  <a href={`mailto:${site.email}`} className="block hover:text-white">
                    {site.email}
                  </a>
                  <p>{site.addressShort}</p>
                </div>
                <a href={site.calendly} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex rounded-xl bg-white px-4 py-2.5 text-[14px] font-medium text-[#241025] transition-transform hover:-translate-y-0.5">
                  Book a free call
                </a>
              </div>
              <FooterCol title="Services" links={services.map((s) => ({ label: s.name, href: `/services/${s.slug}` }))} />
              <FooterCol title="Free tools" links={tools.slice(0, 5).map((t) => ({ label: t.name, href: `/tools/${t.slug}` }))} />
              <FooterCol
                title="Company"
                links={[
                  { label: "About", href: "/about" },
                  { label: "Case Studies", href: "/case-studies" },
                  { label: "Insights", href: "/insights" },
                  { label: "Contact", href: "/contact" },
                  { label: "Privacy", href: "/privacy" },
                  { label: "LinkedIn", href: site.linkedin, external: true },
                ]}
              />
            </div>
          </div>
          <WordmarkRise text="Celesta" className="wordmark -mb-[0.1em] justify-center pt-6 font-medium text-white/95 select-none" />
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { label: string; href: string; external?: boolean }[] }) {
  return (
    <div>
      <p className="text-[11.5px] tracking-[0.14em] text-white/50 uppercase">{title}</p>
      <ul className="mt-4 space-y-2.5">
        {links.map((l) => (
          <li key={l.href}>
            {l.external ? (
              <a href={l.href} target="_blank" rel="noopener noreferrer" className="text-[14.5px] text-white/80 transition-colors hover:text-white">
                {l.label}
              </a>
            ) : (
              <Link href={l.href} className="text-[14.5px] text-white/80 transition-colors hover:text-white">
                {l.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
