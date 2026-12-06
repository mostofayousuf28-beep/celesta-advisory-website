import Link from "next/link";
import { Logo } from "./Logo";
import { Container } from "./ui";
import { site } from "@/lib/site";
import { services } from "@/content/services";
import { tools } from "@/content/tools";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-line bg-surface/60 backdrop-blur">
      <Container className="py-16">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-[300px] text-[15px] leading-relaxed text-muted">
              Strategy and advisory for businesses at every stage. Direction before execution.
            </p>
            <div className="mt-6 space-y-1.5 text-[14px] text-muted">
              <a href={`mailto:${site.email}`} className="block hover:text-fg">
                {site.email}
              </a>
              <p>{site.address}</p>
            </div>
          </div>
          <FooterCol title="Services" links={services.map((s) => ({ label: s.name, href: `/services/${s.slug}` }))} />
          <FooterCol title="Business Tools" links={tools.map((t) => ({ label: t.name, href: `/tools/${t.slug}` }))} />
          <FooterCol
            title="Company"
            links={[
              { label: "About", href: "/about" },
              { label: "Case Studies", href: "/case-studies" },
              { label: "Insights", href: "/insights" },
              { label: "Contact", href: "/contact" },
              { label: "LinkedIn", href: site.linkedin, external: true },
              { label: "Facebook", href: site.facebook, external: true },
            ]}
          />
        </div>
        <div className="mt-14 flex flex-col gap-3 border-t border-line pt-6 text-[13px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Celesta Advisory. Formerly Ontik Advisory.</p>
          <div className="flex gap-5">
            <Link href="/privacy" className="hover:text-fg">
              Privacy Policy
            </Link>
            <span>Dhaka, Bangladesh</span>
          </div>
        </div>
      </Container>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { label: string; href: string; external?: boolean }[] }) {
  return (
    <div>
      <p className="text-[13px] font-medium tracking-[0.08em] text-fg uppercase">{title}</p>
      <ul className="mt-4 space-y-2.5">
        {links.map((l) => (
          <li key={l.href}>
            {l.external ? (
              <a href={l.href} target="_blank" rel="noopener noreferrer" className="text-[15px] text-muted transition-colors hover:text-fg">
                {l.label}
              </a>
            ) : (
              <Link href={l.href} className="text-[15px] text-muted transition-colors hover:text-fg">
                {l.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
