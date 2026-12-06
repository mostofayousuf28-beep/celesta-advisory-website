import Link from "next/link";

export function LogoMark({ className = "h-6 w-6" }: { className?: string }) {
  // The triangle = direction. Two stacked strokes suggest elevation.
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <path d="M16 3 L29.5 27.5 H2.5 Z" fill="var(--accent)" />
      <path d="M16 11.5 L23.2 24.5 H8.8 Z" fill="var(--bg)" />
      <path d="M16 16.5 L20 23.5 H12 Z" fill="var(--accent)" opacity="0.55" />
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`group inline-flex items-center gap-2.5 ${className}`} aria-label="Celesta Advisory home">
      <LogoMark className="h-7 w-7 transition-transform duration-500 group-hover:-translate-y-0.5" />
      <span className="text-[21px] font-medium tracking-[-0.03em] text-fg">
        Celesta
        <span className="ml-1.5 hidden text-[13px] font-normal tracking-[0.14em] text-muted uppercase sm:inline">Advisory</span>
      </span>
    </Link>
  );
}
