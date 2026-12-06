"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";
import { nav, site } from "@/lib/site";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <div
        className={`mx-auto flex max-w-[1200px] items-center justify-between gap-4 rounded-2xl border px-4 py-2.5 transition-all duration-300 sm:px-5 ${
          scrolled || open ? "border-line bg-bg/80 shadow-[0_10px_30px_-18px_rgba(36,16,37,0.35)] backdrop-blur-xl" : "border-line/60 bg-bg/65 backdrop-blur-xl"
        }`}
      >
        <Logo />
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {nav.map((item) => {
            const active = pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3 py-2 text-[15px] transition-colors ${active ? "text-fg" : "text-muted hover:text-fg"}`}
              >
                {item.label}
                {active && <span className="mx-auto mt-0.5 block h-[2px] w-4 rounded-full bg-accent" />}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href={site.calendly}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-xl bg-accent px-4 py-2.5 text-[14px] font-medium text-on-accent transition-colors hover:bg-accent-hover sm:inline-flex"
          >
            Book a free call
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line text-fg lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="mx-auto mt-2 max-w-[1200px] rounded-2xl border border-line bg-bg/95 p-3 backdrop-blur-xl lg:hidden">
          <nav className="flex flex-col" aria-label="Mobile">
            <Link href="/" className="rounded-xl px-4 py-3 text-[17px] text-fg hover:bg-surface-2">
              Home
            </Link>
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className="rounded-xl px-4 py-3 text-[17px] text-fg hover:bg-surface-2">
                {item.label}
              </Link>
            ))}
            <Link href="/contact" className="rounded-xl px-4 py-3 text-[17px] text-fg hover:bg-surface-2">
              Contact
            </Link>
            <a
              href={site.calendly}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 rounded-xl bg-accent px-4 py-3 text-center text-[16px] font-medium text-on-accent"
            >
              Book a free 30-min call
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
