"use client";

import { useMemo, useState } from "react";
import { BarChart, Callout, CurrencySwitch, Metric, NumberField, Panel, ResetButton, Segmented, Slider } from "./kit";
import { cashFlow, type CashFlowInput } from "@/lib/calc";
import { money, type Currency } from "@/lib/format";

const example: CashFlowInput = {
  openingCash: 3_000_000,
  revenue: 600_000,
  growth: 6,
  collectionLag: 1,
  variableCost: 35,
  fixedCost: 750_000,
  fixedGrowth: 1,
  oneOffAmount: 800_000,
  oneOffMonth: 4,
  funding: 0,
  fundingMonth: 0,
  months: 12,
};

export function CashFlow() {
  const [v, setV] = useState<CashFlowInput>(example);
  const [cur, setCur] = useState<Currency>("BDT");
  const [showTable, setShowTable] = useState(false);
  const r = useMemo(() => cashFlow(v), [v]);
  const f = (k: keyof CashFlowInput) => (n: number) => setV((s) => ({ ...s, [k]: n }));
  const m = (n: number) => money(n, cur);

  return (
    <div className="grid gap-4 lg:grid-cols-[0.85fr_1.15fr]">
      <div className="grid content-start gap-4">
        <Panel title="Starting point" action={<CurrencySwitch value={cur} onChange={setCur} />}>
          <div className="grid gap-4">
            <NumberField label="Cash in the bank today" value={v.openingCash} onChange={f("openingCash")} currency={cur} />
            <NumberField label="Monthly revenue (month 1)" value={v.revenue} onChange={f("revenue")} currency={cur} />
            <Slider label="Revenue growth per month" value={v.growth} onChange={f("growth")} min={-10} max={30} step={0.5} format={(x) => `${x}%`} />
            <Segmented
              label="When customers pay"
              value={v.collectionLag}
              onChange={f("collectionLag")}
              options={[
                { value: 0, label: "Same month" },
                { value: 1, label: "30 days" },
                { value: 2, label: "60 days" },
              ]}
            />
          </div>
        </Panel>
        <Panel title="Costs" action={<ResetButton onClick={() => setV(example)} />}>
          <div className="grid gap-4">
            <NumberField label="Fixed costs per month" value={v.fixedCost} onChange={f("fixedCost")} currency={cur} hint="Salaries, rent, software, utilities" />
            <Slider label="Fixed cost growth per month" value={v.fixedGrowth} onChange={f("fixedGrowth")} min={0} max={10} step={0.5} format={(x) => `${x}%`} />
            <Slider label="Variable costs (% of revenue)" value={v.variableCost} onChange={f("variableCost")} min={0} max={95} format={(x) => `${x}%`} />
            <div className="grid grid-cols-2 gap-3">
              <NumberField label="One-off expense" value={v.oneOffAmount} onChange={f("oneOffAmount")} currency={cur} />
              <NumberField label="In month" value={v.oneOffMonth} onChange={f("oneOffMonth")} min={0} max={24} step={1} hint="0 = none" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <NumberField label="Funding / loan in" value={v.funding} onChange={f("funding")} currency={cur} />
              <NumberField label="In month" value={v.fundingMonth} onChange={f("fundingMonth")} min={0} max={24} step={1} hint="0 = none" />
            </div>
            <Segmented
              label="Forecast length"
              value={v.months}
              onChange={f("months")}
              options={[
                { value: 12, label: "12 months" },
                { value: 18, label: "18 months" },
                { value: 24, label: "24 months" },
              ]}
            />
          </div>
        </Panel>
      </div>

      <div className="grid content-start gap-4 lg:sticky lg:top-28">
        <Panel title="Cash position, month by month">
          {r.firstNegative ? (
            <Callout tone="warn">
              <strong className="font-medium">Shortfall in month {r.firstNegative.month}.</strong> Cash drops to {m(r.firstNegative.closing)}. You&apos;d need at least{" "}
              {m(-r.lowest.closing)} more by then, or lower costs, or faster collections.
            </Callout>
          ) : (
            <Callout tone="good">
              <strong className="font-medium">No shortfall in this period.</strong> The lowest point is {m(r.lowest.closing)} in month {r.lowest.month}.
            </Callout>
          )}
          <div className="mt-5">
            <BarChart data={r.rows.map((x) => x.net)} line={r.rows.map((x) => x.closing)} format={m} />
            <div className="mt-2 flex gap-5 text-[12.5px] text-muted">
              <span className="inline-flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-sm bg-accent" />
                Net cash flow
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-0.5 w-4 bg-fg" />
                Closing balance
              </span>
            </div>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Metric label="Closing cash" value={m(r.closing)} tone={r.closing >= 0 ? "default" : "bad"} />
            <Metric label="Lowest point" value={m(r.lowest.closing)} sub={`Month ${r.lowest.month}`} tone={r.lowest.closing < 0 ? "bad" : "default"} />
            <Metric label="Total cash in" value={m(r.totalIn)} />
            <Metric label="Total cash out" value={m(r.totalOut)} />
          </div>
          <button type="button" onClick={() => setShowTable((x) => !x)} className="mt-5 text-[14px] font-medium text-accent">
            {showTable ? "Hide" : "Show"} monthly table
          </button>
          {showTable && (
            <div className="mt-3 max-h-[360px] overflow-auto rounded-xl border border-line">
              <table className="w-full text-left text-[13px] tnum">
                <thead className="sticky top-0 bg-surface-2 text-muted">
                  <tr>
                    {["Month", "Cash in", "Cash out", "Net", "Closing"].map((h) => (
                      <th key={h} className="px-3 py-2 font-medium">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {r.rows.map((row) => (
                    <tr key={row.month} className="border-t border-line">
                      <td className="px-3 py-2">M{row.month}</td>
                      <td className="px-3 py-2">{m(row.inflow)}</td>
                      <td className="px-3 py-2">{m(row.outflow)}</td>
                      <td className={`px-3 py-2 ${row.net < 0 ? "text-rose-600 dark:text-rose-400" : ""}`}>{m(row.net)}</td>
                      <td className={`px-3 py-2 font-medium ${row.closing < 0 ? "text-rose-600 dark:text-rose-400" : ""}`}>{m(row.closing)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Panel>
      </div>
    </div>
  );
}
