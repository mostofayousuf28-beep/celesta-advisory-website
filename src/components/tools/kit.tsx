"use client";

import { useId, type ReactNode } from "react";
import { type Currency, currencySymbol } from "@/lib/format";

export function Panel({ title, children, className = "", action }: { title?: string; children: ReactNode; className?: string; action?: ReactNode }) {
  return (
    <div className={`rounded-2xl border border-line bg-surface/85 p-6 backdrop-blur-sm sm:p-7 ${className}`}>
      {(title || action) && (
        <div className="mb-5 flex items-center justify-between gap-4">
          {title && <h2 className="text-[17px] font-medium tracking-[-0.01em]">{title}</h2>}
          {action}
        </div>
      )}
      {children}
    </div>
  );
}

export function NumberField({
  label,
  value,
  onChange,
  currency,
  suffix,
  hint,
  min,
  max,
  step,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  currency?: Currency;
  suffix?: string;
  hint?: string;
  min?: number;
  max?: number;
  step?: number;
}) {
  const id = useId();
  return (
    <div className="grid gap-1.5">
      <label htmlFor={id} className="text-[13.5px] text-muted">
        {label}
      </label>
      <div className="relative">
        {currency && <span className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[15px] text-muted">{currencySymbol[currency]}</span>}
        <input
          id={id}
          type="number"
          inputMode="decimal"
          className={`field ${currency ? "pl-8" : ""} ${suffix ? "pr-12" : ""}`}
          value={Number.isFinite(value) ? value : 0}
          min={min}
          max={max}
          step={step ?? "any"}
          onChange={(e) => onChange(e.target.value === "" ? 0 : parseFloat(e.target.value))}
        />
        {suffix && <span className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-[14px] text-muted">{suffix}</span>}
      </div>
      {hint && <p className="text-[12.5px] text-muted">{hint}</p>}
    </div>
  );
}

export function Slider({
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
  format,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min: number;
  max: number;
  step?: number;
  format?: (v: number) => string;
}) {
  const id = useId();
  return (
    <div className="grid gap-2">
      <div className="flex items-center justify-between">
        <label htmlFor={id} className="text-[13.5px] text-muted">
          {label}
        </label>
        <span className="text-[14px] font-medium tnum">{format ? format(value) : value}</span>
      </div>
      <input id={id} type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(parseFloat(e.target.value))} className="w-full" />
    </div>
  );
}

export function Segmented<T extends string | number>({
  options,
  value,
  onChange,
  label,
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
  label?: string;
}) {
  return (
    <div className="grid gap-1.5">
      {label && <span className="text-[13.5px] text-muted">{label}</span>}
      <div className="inline-flex rounded-xl border border-line bg-surface-2 p-1" role="radiogroup" aria-label={label}>
        {options.map((o) => (
          <button
            key={String(o.value)}
            type="button"
            role="radio"
            aria-checked={value === o.value}
            onClick={() => onChange(o.value)}
            className={`flex-1 rounded-lg px-3 py-1.5 text-[13.5px] font-medium whitespace-nowrap transition-colors ${
              value === o.value ? "bg-surface text-fg shadow-sm" : "text-muted hover:text-fg"
            }`}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function CurrencySwitch({ value, onChange }: { value: Currency; onChange: (c: Currency) => void }) {
  return (
    <Segmented
      options={[
        { value: "BDT" as Currency, label: "৳ BDT" },
        { value: "USD" as Currency, label: "$ USD" },
      ]}
      value={value}
      onChange={onChange}
    />
  );
}

export function Metric({ label, value, sub, tone = "default", big }: { label: string; value: string; sub?: string; tone?: "default" | "good" | "bad" | "accent"; big?: boolean }) {
  const color = tone === "good" ? "text-emerald-600 dark:text-emerald-400" : tone === "bad" ? "text-rose-600 dark:text-rose-400" : tone === "accent" ? "text-accent" : "text-fg";
  return (
    <div className="rounded-xl border border-line bg-surface-2/60 p-4">
      <p className="text-[12.5px] text-muted">{label}</p>
      <p className={`mt-1.5 font-medium tracking-[-0.03em] tnum ${big ? "text-[30px]" : "text-[22px]"} ${color}`}>{value}</p>
      {sub && <p className="mt-1 text-[12px] leading-snug text-muted">{sub}</p>}
    </div>
  );
}

export function Callout({ tone = "info", children }: { tone?: "info" | "good" | "warn"; children: ReactNode }) {
  const styles = {
    info: "border-line bg-accent-soft",
    good: "border-emerald-500/30 bg-emerald-500/10",
    warn: "border-rose-500/30 bg-rose-500/10",
  }[tone];
  return <div className={`rounded-xl border px-4 py-3 text-[14px] leading-relaxed ${styles}`}>{children}</div>;
}

/** Responsive SVG bar chart with optional line overlay and negative values. */
export function BarChart({
  data,
  line,
  height = 220,
  format,
  labels,
}: {
  data: number[];
  line?: number[];
  height?: number;
  format: (v: number) => string;
  labels?: string[];
}) {
  const w = 640;
  const h = height;
  const pad = { t: 14, r: 8, b: 26, l: 58 };
  const all = [...data, ...(line ?? []), 0];
  const max = Math.max(...all);
  const min = Math.min(...all);
  const span = max - min || 1;
  const y = (v: number) => pad.t + ((max - v) / span) * (h - pad.t - pad.b);
  const innerW = w - pad.l - pad.r;
  const bw = innerW / data.length;
  const ticks = [max, (max + min) / 2, min];
  const every = Math.ceil(data.length / 8);
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full" role="img" aria-label="Chart">
      {ticks.map((t, i) => (
        <g key={i}>
          <line x1={pad.l} x2={w - pad.r} y1={y(t)} y2={y(t)} stroke="var(--line)" />
          <text x={pad.l - 8} y={y(t) + 4} textAnchor="end" fontSize="11" fill="var(--muted)" className="tnum">
            {format(t)}
          </text>
        </g>
      ))}
      <line x1={pad.l} x2={w - pad.r} y1={y(0)} y2={y(0)} stroke="var(--muted)" strokeOpacity="0.4" />
      {data.map((v, i) => {
        const x = pad.l + i * bw + bw * 0.18;
        const top = Math.min(y(v), y(0));
        const bh = Math.max(1, Math.abs(y(v) - y(0)));
        return (
          <g key={i}>
            <rect x={x} y={top} width={bw * 0.64} height={bh} rx={Math.min(4, bw * 0.2)} fill={v < 0 ? "#e11d48" : "var(--accent)"} opacity={v < 0 ? 0.75 : 0.9}>
              <title>{`${labels?.[i] ?? `M${i + 1}`}: ${format(v)}`}</title>
            </rect>
            {i % every === 0 && (
              <text x={x + bw * 0.32} y={h - 8} textAnchor="middle" fontSize="11" fill="var(--muted)">
                {labels?.[i] ?? `M${i + 1}`}
              </text>
            )}
          </g>
        );
      })}
      {line && (
        <polyline
          fill="none"
          stroke="var(--fg)"
          strokeWidth="2"
          strokeLinejoin="round"
          strokeLinecap="round"
          points={line.map((v, i) => `${pad.l + i * bw + bw / 2},${y(v)}`).join(" ")}
        />
      )}
    </svg>
  );
}

export function StackBar({ parts, format }: { parts: { label: string; value: number; color: string }[]; format: (v: number) => string }) {
  const total = parts.reduce((s, p) => s + Math.max(0, p.value), 0) || 1;
  return (
    <div>
      <div className="flex h-4 overflow-hidden rounded-full bg-surface-3">
        {parts.map((p) => (
          <div key={p.label} style={{ width: `${(Math.max(0, p.value) / total) * 100}%`, background: p.color }} title={`${p.label}: ${format(p.value)}`} />
        ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
        {parts.map((p) => (
          <span key={p.label} className="inline-flex items-center gap-2 text-[13px] text-muted">
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: p.color }} />
            {p.label} <span className="text-fg tnum">{format(p.value)}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export function ResetButton({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="text-[13px] font-medium text-muted hover:text-accent">
      Reset example
    </button>
  );
}
