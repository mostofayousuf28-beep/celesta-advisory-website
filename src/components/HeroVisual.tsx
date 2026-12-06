import { LogoMark } from "./Logo";

/** Abstract "advisory desk": the artefacts Celesta produces, floating above the ambient light. */
export function HeroVisual() {
  const bars = [38, 46, 44, 58, 63, 71, 78, 92];
  return (
    <div className="relative mx-auto mt-16 h-[420px] w-full max-w-[1040px] sm:h-[460px]" aria-hidden="true">
      {/* Main card: financial model */}
      <div className="float-slow absolute top-6 left-1/2 w-[min(560px,92%)] -translate-x-1/2 rounded-2xl border border-line bg-surface/90 p-6 shadow-[0_30px_80px_-40px_rgba(36,16,37,0.55)] backdrop-blur-md">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <LogoMark className="h-5 w-5" />
            <span className="text-[14px] font-medium">Financial model · 3 scenarios</span>
          </div>
          <span className="rounded-full bg-accent-soft px-2.5 py-1 text-[11px] font-medium text-accent">Investor-ready</span>
        </div>
        <div className="mt-5 grid grid-cols-3 gap-3">
          {[
            ["Pessimistic", "$0.9M"],
            ["Moderate", "$1.6M"],
            ["Optimistic", "$2.4M"],
          ].map(([k, v], i) => (
            <div key={k} className={`rounded-xl border border-line p-3 ${i === 1 ? "bg-accent-soft" : "bg-surface-2"}`}>
              <p className="text-[11px] text-muted">{k}</p>
              <p className="mt-1 text-[20px] font-medium tracking-[-0.02em] tnum">{v}</p>
              <p className="text-[11px] text-muted">Y3 revenue</p>
            </div>
          ))}
        </div>
        <div className="mt-5 flex h-[120px] items-end gap-2">
          {bars.map((h, i) => (
            <div key={i} className="flex-1 rounded-t-md" style={{ height: `${h}%`, background: i >= 5 ? "var(--accent)" : "var(--surface-3)" }} />
          ))}
        </div>
        <div className="mt-2 flex justify-between text-[11px] text-muted tnum">
          <span>Q1</span>
          <span>Q4</span>
          <span>Q8</span>
        </div>
      </div>

      {/* Left card: checklist */}
      <div className="float-slower absolute top-[210px] left-0 hidden w-[250px] rounded-2xl border border-line bg-surface/90 p-5 shadow-[0_30px_60px_-40px_rgba(36,16,37,0.5)] backdrop-blur-md md:block">
        <p className="text-[13px] font-medium">Fundraising readiness</p>
        <ul className="mt-3 space-y-2.5 text-[13px]">
          {["Market research", "Financial model", "Business plan", "Investment teaser", "Pitch deck"].map((x, i) => (
            <li key={x} className="flex items-center gap-2.5">
              <span className={`flex h-4 w-4 items-center justify-center rounded-full ${i < 4 ? "bg-accent text-on-accent" : "border border-line"}`}>
                {i < 4 && (
                  <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round">
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                )}
              </span>
              <span className={i < 4 ? "text-fg" : "text-muted"}>{x}</span>
            </li>
          ))}
        </ul>
        <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-surface-3">
          <div className="h-full w-4/5 rounded-full bg-accent" />
        </div>
      </div>

      {/* Right card: runway */}
      <div className="float-slow absolute top-[250px] right-0 hidden w-[240px] rounded-2xl border border-line bg-surface/90 p-5 shadow-[0_30px_60px_-40px_rgba(36,16,37,0.5)] backdrop-blur-md md:block">
        <p className="text-[13px] text-muted">Runway</p>
        <p className="mt-1 text-[34px] leading-none font-medium tracking-[-0.03em] tnum">
          18 <span className="text-[16px] text-muted">months</span>
        </p>
        <svg viewBox="0 0 200 60" className="mt-4 w-full">
          <path d="M0 50 C40 46 60 40 90 30 S150 14 200 6" fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M0 50 C40 46 60 40 90 30 S150 14 200 6 V60 H0Z" fill="var(--accent-soft)" />
        </svg>
        <p className="mt-2 text-[12px] text-muted">Break-even in month 14</p>
      </div>
    </div>
  );
}
