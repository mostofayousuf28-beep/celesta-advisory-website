"use client";

import { useMemo, useState } from "react";
import { Callout, CurrencySwitch, NumberField, Panel, ResetButton, Slider } from "./kit";
import { stageInfo, valuation, type Stage, type ValuationInput } from "@/lib/calc";
import { money, pct, type Currency } from "@/lib/format";

const example: ValuationInput = {
  stage: "seed",
  arr: 180_000,
  growth: 120,
  multiple: 6,
  raise: 500_000,
  equity: 15,
  teamScore: 4,
  marketScore: 4,
  tractionScore: 3,
};

const sectors = [
  { label: "SaaS / software", multiple: 6 },
  { label: "Fintech", multiple: 5 },
  { label: "Marketplace", multiple: 3 },
  { label: "E-commerce / D2C", multiple: 1.5 },
  { label: "Healthtech / Edtech", multiple: 4 },
  { label: "Services / agency", multiple: 1 },
];

// Stage benchmarks are in USD; convert when viewing in BDT.
const USD_TO_BDT = 122;

export function Valuation() {
  const [v, setV] = useState<ValuationInput>(example);
  const [cur, setCur] = useState<Currency>("USD");
  const fx = cur === "BDT" ? USD_TO_BDT : 1;
  const r = useMemo(() => valuation({ ...v, arr: v.arr / fx, raise: v.raise / fx }), [v, fx]);
  const f = (k: keyof ValuationInput) => (n: number) => setV((s) => ({ ...s, [k]: n }));
  const m = (n: number) => money(n * fx, cur);

  const switchCurrency = (c: Currency) => {
    if (c === cur) return;
    const factor = c === "BDT" ? USD_TO_BDT : 1 / USD_TO_BDT;
    setV((s) => ({ ...s, arr: Math.round(s.arr * factor), raise: Math.round(s.raise * factor) }));
    setCur(c);
  };

  const methods = [
    { label: "Revenue multiple", value: r.revenueMethod, note: `ARR × ${r.effMultiple.toFixed(1)} (growth-adjusted)` },
    { label: "Stage benchmark", value: r.stageMethod, note: `${stageInfo[v.stage].label}, scored on team, market and traction` },
    { label: "Implied by your round", value: r.preFromRaise, note: `${m(v.raise / fx)} for ${v.equity}%` },
  ];
  const maxM = Math.max(...methods.map((x) => (Number.isFinite(x.value) ? x.value : 0)), 1);

  return (
    <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="grid content-start gap-4">
        <Panel title="Company" action={<CurrencySwitch value={cur} onChange={switchCurrency} />}>
          <div className="grid gap-4">
            <div className="grid gap-1.5">
              <label htmlFor="stage" className="text-[13.5px] text-muted">
                Stage
              </label>
              <select id="stage" className="field" value={v.stage} onChange={(e) => setV((s) => ({ ...s, stage: e.target.value as Stage }))}>
                {(Object.keys(stageInfo) as Stage[]).map((k) => (
                  <option key={k} value={k}>
                    {stageInfo[k].label}
                  </option>
                ))}
              </select>
            </div>
            <div className="grid gap-1.5">
              <label htmlFor="sector" className="text-[13.5px] text-muted">
                Sector
              </label>
              <select
                id="sector"
                className="field"
                value={sectors.find((s) => s.multiple === v.multiple)?.label ?? sectors[0].label}
                onChange={(e) => setV((s) => ({ ...s, multiple: sectors.find((x) => x.label === e.target.value)!.multiple }))}
              >
                {sectors.map((s) => (
                  <option key={s.label}>{s.label}</option>
                ))}
              </select>
            </div>
            <NumberField label="Annual revenue (run-rate)" value={v.arr} onChange={f("arr")} currency={cur} hint="Monthly revenue × 12. Use 0 if pre-revenue." />
            <Slider label="Year-on-year growth" value={v.growth} onChange={f("growth")} min={0} max={400} step={5} format={(x) => `${x}%`} />
          </div>
        </Panel>
        <Panel title="Scorecard & round" action={<ResetButton onClick={() => { setV(example); setCur("USD"); }} />}>
          <div className="grid gap-4">
            <Slider label="Team strength" value={v.teamScore} onChange={f("teamScore")} min={1} max={5} format={(x) => `${x}/5`} />
            <Slider label="Market size & timing" value={v.marketScore} onChange={f("marketScore")} min={1} max={5} format={(x) => `${x}/5`} />
            <Slider label="Traction & proof" value={v.tractionScore} onChange={f("tractionScore")} min={1} max={5} format={(x) => `${x}/5`} />
            <div className="grid grid-cols-2 gap-3">
              <NumberField label="Amount you're raising" value={v.raise} onChange={f("raise")} currency={cur} />
              <NumberField label="Equity offered" value={v.equity} onChange={f("equity")} suffix="%" min={0} max={100} />
            </div>
          </div>
        </Panel>
      </div>

      <div className="grid content-start gap-4 lg:sticky lg:top-28">
        <div className="relative overflow-hidden rounded-2xl bg-[#1a0b1b] p-7 text-white sm:p-9">
          <div className="absolute -top-24 -right-16 h-80 w-80 rounded-full bg-[#993b86] opacity-60 blur-3xl" aria-hidden="true" />
          <p className="relative text-[13px] tracking-[0.1em] text-white/60 uppercase">Indicative pre-money valuation</p>
          <p className="relative mt-3 text-[56px] leading-none font-medium tracking-[-0.05em] tnum">{m(r.mid)}</p>
          <p className="relative mt-3 text-[15px] text-white/75 tnum">
            Range {m(r.low)} to {m(r.high)}
          </p>
          <div className="relative mt-7 grid grid-cols-3 gap-3">
            <div className="rounded-xl bg-white/[0.07] p-3.5">
              <p className="text-[12px] text-white/60">Post-money</p>
              <p className="mt-1 text-[16px] font-medium tnum sm:text-[19px]">{m(r.postMoney)}</p>
            </div>
            <div className="rounded-xl bg-white/[0.07] p-3.5">
              <p className="text-[12px] text-white/60">Dilution at mid</p>
              <p className="mt-1 text-[16px] font-medium tnum sm:text-[19px]">{pct(r.impliedDilution)}</p>
            </div>
            <div className="rounded-xl bg-white/[0.07] p-3.5">
              <p className="text-[12px] text-white/60">Typical at stage</p>
              <p className="mt-1 text-[16px] font-medium tnum sm:text-[19px]">
                {r.typicalDilution[0]}–{r.typicalDilution[1]}%
              </p>
            </div>
          </div>
        </div>
        <Panel title="How we got there">
          <div className="grid gap-4">
            {methods.map((x) => (
              <div key={x.label}>
                <div className="flex items-baseline justify-between gap-3">
                  <p className="text-[15px] font-medium">{x.label}</p>
                  <p className="text-[15px] font-medium tnum">{Number.isFinite(x.value) && x.value > 0 ? m(x.value) : "n/a"}</p>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-surface-3">
                  <div className="h-full rounded-full bg-accent transition-all" style={{ width: `${Number.isFinite(x.value) ? (x.value / maxM) * 100 : 0}%` }} />
                </div>
                <p className="mt-1.5 text-[12.5px] text-muted">{x.note}</p>
              </div>
            ))}
          </div>
          {Number.isFinite(r.impliedDilution) && (r.impliedDilution > r.typicalDilution[1] || v.equity > r.typicalDilution[1]) ? (
            <div className="mt-5">
              <Callout tone="warn">You may be giving away more equity than is typical at this stage. Consider a smaller round or a stronger valuation story.</Callout>
            </div>
          ) : (
            <div className="mt-5">
              <Callout>
                Valuation is a negotiation, not a formula. Use this range to sanity-check your ask. Investors will test the assumptions behind it.
              </Callout>
            </div>
          )}
        </Panel>
        <p className="px-1 text-[12px] leading-relaxed text-muted">
          Indicative only. Stage benchmarks reflect typical early-stage rounds in South and Southeast Asia (USD). BDT shown at ৳{USD_TO_BDT} per $1. Not
          investment advice.
        </p>
      </div>
    </div>
  );
}
