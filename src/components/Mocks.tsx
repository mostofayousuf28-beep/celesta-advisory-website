/* Small product-style mock-ups that sit on landscape panels, the way Nouva shows product shots. */
import { LogoMark } from "./Logo";

const glass = "rounded-xl border border-white/15 bg-[#160a17]/75 text-white shadow-[0_20px_50px_-20px_rgba(0,0,0,0.6)] backdrop-blur-md";

export function LandscapePanel({
  children,
  src = "/images/panel-dusk.jpg",
  className = "",
  position = "50% 50%",
}: {
  children?: React.ReactNode;
  src?: string;
  className?: string;
  position?: string;
}) {
  return (
    <div className={`relative overflow-hidden rounded-[12px] ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: position }} loading="lazy" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
      <div className="relative flex h-full w-full items-center justify-center p-5">{children}</div>
    </div>
  );
}

export function ModelMock() {
  const bars = [32, 40, 38, 52, 58, 66, 74, 90];
  return (
    <div className={`${glass} w-full max-w-[300px] p-4`}>
      <div className="flex items-center justify-between text-[11px]">
        <span className="flex items-center gap-1.5 font-medium">
          <LogoMark className="h-3.5 w-3.5" /> Financial model
        </span>
        <span className="rounded-full bg-white/10 px-2 py-0.5 text-white/80">3 scenarios</span>
      </div>
      <p className="mt-3 text-[11px] text-white/60">Y3 revenue · moderate</p>
      <p className="text-[24px] leading-none font-medium tracking-[-0.03em] tnum">$1.6M</p>
      <div className="mt-3 flex h-16 items-end gap-1.5">
        {bars.map((h, i) => (
          <div key={i} className="flex-1 rounded-t-[3px]" style={{ height: `${h}%`, background: i > 4 ? "#c776b5" : "rgba(255,255,255,0.18)" }} />
        ))}
      </div>
    </div>
  );
}

export function ChecklistMock() {
  return (
    <div className={`${glass} w-full max-w-[260px] p-4`}>
      <p className="text-[12px] font-medium">Investor readiness</p>
      <ul className="mt-3 space-y-2 text-[11.5px]">
        {["Market research", "Financial model", "Business plan", "Teaser & deck"].map((x, i) => (
          <li key={x} className="flex items-center gap-2">
            <span className={`flex h-3.5 w-3.5 items-center justify-center rounded-full ${i < 3 ? "bg-[#c776b5]" : "border border-white/40"}`}>
              {i < 3 && (
                <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
              )}
            </span>
            <span className={i < 3 ? "" : "text-white/60"}>{x}</span>
          </li>
        ))}
      </ul>
      <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/15">
        <div className="h-full w-3/4 rounded-full bg-[#c776b5]" />
      </div>
    </div>
  );
}

export function ProcessMock() {
  return (
    <div className={`${glass} w-full max-w-[280px] p-4`}>
      <p className="text-[12px] font-medium">Order-to-cash process</p>
      <div className="mt-3 space-y-2">
        {[
          ["Order received", "Auto"],
          ["Invoice issued", "SOP-04"],
          ["Payment matched", "Daily"],
          ["Month-end close", "Day 3"],
        ].map(([a, b], i) => (
          <div key={a} className="flex items-center gap-2 text-[11.5px]">
            <span className="flex h-5 w-5 items-center justify-center rounded-md bg-white/10 text-[10px] tnum">{i + 1}</span>
            <span className="flex-1">{a}</span>
            <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] text-white/75">{b}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function DashboardMock() {
  return (
    <div className={`${glass} w-full max-w-[300px] p-4`}>
      <div className="flex items-center justify-between text-[11px]">
        <span className="font-medium">Operations dashboard</span>
        <span className="text-white/60">Live</span>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {[
          ["Cycle time", "−38%"],
          ["Data sources", "12"],
          ["Automated", "64%"],
        ].map(([k, v]) => (
          <div key={k} className="rounded-lg bg-white/[0.08] p-2">
            <p className="text-[9.5px] text-white/60">{k}</p>
            <p className="mt-0.5 text-[15px] font-medium tnum">{v}</p>
          </div>
        ))}
      </div>
      <svg viewBox="0 0 200 50" className="mt-3 w-full">
        <path d="M0 42 C30 40 50 30 80 28 S140 12 200 6" fill="none" stroke="#c776b5" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M0 46 C40 44 70 40 100 38 S160 30 200 26" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" strokeDasharray="3 3" />
      </svg>
    </div>
  );
}

export function ResearchMock() {
  return (
    <div className={`${glass} w-full max-w-[280px] p-4`}>
      <p className="text-[12px] font-medium">Programme impact · endline</p>
      <div className="mt-3 space-y-2.5">
        {[
          ["Households reached", 82],
          ["Income uplift", 64],
          ["Service uptake", 71],
        ].map(([k, v]) => (
          <div key={k as string}>
            <div className="flex justify-between text-[11px]">
              <span>{k}</span>
              <span className="tnum text-white/75">{v}%</span>
            </div>
            <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-white/15">
              <div className="h-full rounded-full bg-[#c776b5]" style={{ width: `${v}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function RunwayMock() {
  return (
    <div className={`${glass} w-full max-w-[240px] p-4`}>
      <p className="text-[11px] text-white/60">Runway</p>
      <p className="mt-1 text-[28px] leading-none font-medium tracking-[-0.03em] tnum">
        18 <span className="text-[13px] text-white/60">months</span>
      </p>
      <svg viewBox="0 0 200 50" className="mt-3 w-full">
        <path d="M0 44 C40 42 60 34 90 26 S150 12 200 4" fill="none" stroke="#c776b5" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M0 44 C40 42 60 34 90 26 S150 12 200 4 V50 H0Z" fill="rgba(199,118,181,0.18)" />
      </svg>
      <p className="mt-1 text-[10.5px] text-white/60">Break-even in month 14</p>
    </div>
  );
}
