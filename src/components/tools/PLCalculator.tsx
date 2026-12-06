"use client";

import { useMemo, useState } from "react";
import { BarChart, Callout, CurrencySwitch, Metric, NumberField, Panel, ResetButton, Slider } from "./kit";
import { profitAndLoss, type PLInput } from "@/lib/calc";
import { money, pct, type Currency } from "@/lib/format";

const example: PLInput = {
  revenue: 900_000,
  growth: 5,
  cogs: 40,
  salaries: 650_000,
  marketing: 180_000,
  rent: 90_000,
  other: 110_000,
  taxRate: 27.5,
  cash: 6_000_000,
};

export function PLCalculator() {
  const [v, setV] = useState<PLInput>(example);
  const [cur, setCur] = useState<Currency>("BDT");
  const r = useMemo(() => profitAndLoss(v), [v]);
  const f = (k: keyof PLInput) => (n: number) => setV((s) => ({ ...s, [k]: n }));
  const m = (n: number) => money(n, cur);

  const runwayText =
    r.burn === 0 ? "Profitable" : r.runwayMonths === null ? "60+ months" : `${r.runwayMonths.toFixed(1)} months`;

  const rows: [string, number, boolean?][] = [
    ["Revenue", v.revenue],
    ["Cost of sales", -v.revenue * (v.cogs / 100)],
    ["Gross profit", r.grossProfit, true],
    ["Salaries", -v.salaries],
    ["Marketing", -v.marketing],
    ["Rent & utilities", -v.rent],
    ["Other operating costs", -v.other],
    ["Operating profit (EBIT)", r.ebit, true],
    ["Tax", -r.tax],
    ["Net profit", r.net, true],
  ];

  return (
    <div className="grid gap-4 lg:grid-cols-[0.85fr_1.15fr]">
      <div className="grid content-start gap-4">
        <Panel title="Revenue" action={<CurrencySwitch value={cur} onChange={setCur} />}>
          <div className="grid gap-4">
            <NumberField label="Monthly revenue" value={v.revenue} onChange={f("revenue")} currency={cur} />
            <Slider label="Monthly growth" value={v.growth} onChange={f("growth")} min={-10} max={30} step={0.5} format={(x) => `${x}%`} />
            <Slider label="Cost of sales (% of revenue)" value={v.cogs} onChange={f("cogs")} min={0} max={95} format={(x) => `${x}%`} />
          </div>
        </Panel>
        <Panel title="Monthly operating costs" action={<ResetButton onClick={() => setV(example)} />}>
          <div className="grid gap-4 sm:grid-cols-2">
            <NumberField label="Salaries" value={v.salaries} onChange={f("salaries")} currency={cur} />
            <NumberField label="Marketing" value={v.marketing} onChange={f("marketing")} currency={cur} />
            <NumberField label="Rent & utilities" value={v.rent} onChange={f("rent")} currency={cur} />
            <NumberField label="Other" value={v.other} onChange={f("other")} currency={cur} />
            <NumberField label="Tax rate on profit" value={v.taxRate} onChange={f("taxRate")} suffix="%" />
            <NumberField label="Cash in the bank" value={v.cash} onChange={f("cash")} currency={cur} />
          </div>
        </Panel>
      </div>

      <div className="grid content-start gap-4 lg:sticky lg:top-28">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Metric label="Net profit / month" value={m(r.net)} tone={r.net >= 0 ? "good" : "bad"} sub={`Margin ${pct(r.netMargin)}`} />
          <Metric label="Burn rate" value={r.burn > 0 ? m(r.burn) : "None"} tone={r.burn > 0 ? "bad" : "good"} sub="Net cash out per month" />
          <Metric label="Runway" value={runwayText} tone={r.burn === 0 ? "good" : r.runwayMonths !== null && r.runwayMonths < 6 ? "bad" : "default"} sub="With growth applied" />
          <Metric label="Break-even revenue" value={m(r.breakEvenRevenue)} sub={`Gross margin ${pct(r.grossMargin)}`} tone="accent" />
        </div>

        {r.net >= 0 ? (
          <Callout tone="good">
            <strong className="font-medium">You&apos;re profitable</strong>: about {m(r.annualNet)} a year at today&apos;s numbers.
          </Callout>
        ) : r.breakEvenMonth ? (
          <Callout>
            At {v.growth}% monthly growth you <strong className="font-medium">break even in month {r.breakEvenMonth}</strong>
            {r.runwayMonths !== null && r.runwayMonths < r.breakEvenMonth ? (
              <>
                {" "}but cash runs out in month {Math.ceil(r.runwayMonths)}. You&apos;ll need roughly{" "}
                <strong className="font-medium">{m(Math.abs(Math.min(...r.series.map((s) => s.cash))))}</strong> more funding, or a cheaper path to break-even.
              </>
            ) : (
              <>, before your cash runs out.</>
            )}
          </Callout>
        ) : (
          <Callout tone="warn">At these numbers the business doesn&apos;t reach break-even within 5 years. Revisit pricing, margins or fixed costs.</Callout>
        )}

        <Panel title="Next 24 months">
          <BarChart data={r.series.map((s) => s.net)} line={r.series.map((s) => s.cash)} format={m} />
          <div className="mt-2 flex gap-5 text-[12.5px] text-muted">
            <span className="inline-flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-sm bg-accent" /> Monthly net profit
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-0.5 w-4 bg-fg" /> Cash balance
            </span>
          </div>
        </Panel>

        <Panel title="Monthly P&L statement">
          <table className="w-full text-[14px] tnum">
            <tbody>
              {rows.map(([label, val, bold]) => (
                <tr key={label} className={bold ? "border-t border-line" : ""}>
                  <td className={`py-2 ${bold ? "font-medium" : "text-muted"}`}>{label}</td>
                  <td className={`py-2 text-right ${bold ? "font-medium" : ""} ${bold && val < 0 ? "text-rose-600 dark:text-rose-400" : ""}`}>{money(val, cur, false)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Panel>
      </div>
    </div>
  );
}
