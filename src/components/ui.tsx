import Link from "next/link";
import type { ReactNode } from "react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1160px] px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function Section({
  children,
  className = "",
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`relative py-14 sm:py-20 ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-3 py-1 text-[12px] font-medium tracking-[0.08em] text-muted uppercase backdrop-blur ${className}`}
    >
      <svg width="8" height="8" viewBox="0 0 10 10" aria-hidden="true">
        <path d="M5 0.5 L9.5 9 H0.5 Z" fill="var(--accent)" />
      </svg>
      {children}
    </span>
  );
}

export function SectionHead({
  eyebrow,
  title,
  lead,
  align = "left",
  className = "",
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  const center = align === "center";
  return (
    <div className={`${center ? "mx-auto text-center" : ""} max-w-[680px] ${className}`}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="mt-5 text-[34px] leading-[1.08] font-medium tracking-[-0.035em] text-balance sm:text-[46px]">{title}</h2>
      {lead && <p className="mt-5 text-[17px] leading-relaxed text-pretty text-muted">{lead}</p>}
    </div>
  );
}

type BtnProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline" | "ghost";
  external?: boolean;
  className?: string;
  arrow?: boolean;
};

export function Button({ href, children, variant = "primary", external, className = "", arrow }: BtnProps) {
  const base =
    "group inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-[15px] font-medium transition-all duration-200 whitespace-nowrap";
  const styles = {
    primary: "bg-accent text-on-accent hover:bg-accent-hover shadow-[0_8px_24px_-12px_var(--accent)]",
    outline: "border border-line bg-surface/60 text-fg backdrop-blur hover:bg-surface-2",
    ghost: "text-fg hover:text-accent px-0 py-0",
  }[variant];
  const content = (
    <>
      {children}
      {arrow && (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="transition-transform group-hover:translate-x-0.5" aria-hidden="true">
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      )}
    </>
  );
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={`${base} ${styles} ${className}`}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={`${base} ${styles} ${className}`}>
      {content}
    </Link>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-2xl border border-line bg-surface/80 backdrop-blur-sm ${className}`}>{children}</div>;
}

export function Check({ className = "" }: { className?: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`} aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

export function Initials({ name, className = "" }: { name: string; className?: string }) {
  const parts = name.replace(/^Md\.\s*/, "").split(" ").filter(Boolean);
  const initials = (parts[0]?.[0] ?? "") + (parts[parts.length - 1]?.[0] ?? "");
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full bg-accent-soft font-medium text-accent ${className}`}
      aria-hidden="true"
    >
      {initials}
    </span>
  );
}

export function PageHero({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="relative pt-36 pb-16 sm:pt-44 sm:pb-20">
      <Container>
        <div className="max-w-[820px]">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="mt-6 text-[44px] leading-[1.02] font-medium tracking-[-0.045em] text-balance sm:text-[64px]">{title}</h1>
          {lead && <p className="mt-6 max-w-[620px] text-[18px] leading-relaxed text-pretty text-muted">{lead}</p>}
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </div>
      </Container>
    </section>
  );
}
