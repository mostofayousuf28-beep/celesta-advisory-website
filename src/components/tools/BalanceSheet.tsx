"use client";

import { useMemo, useState } from "react";
import { CurrencySwitch, Metric, NumberField, Panel, ResetButton, StackBar, Callout } from "./kit";
import { balanceSheet, type BalanceInput } from "@/lib/calc";
import { money, ratio, type Currency, pct } from "@/lib/format";

const example: BalanceInput = {
  cash: 1_800_000,
  receivables: 950_000,
  inventory: 1_200_000,
  otherCurrent: 150_000,
  ppe: 3_400_000,
  intangibles: 500_000,
  otherNonCurrent: 0,
  payables: 780_000,
  shortDebt: 600_000,
  accrued: 220_000,
  longDebt: 2_000_000,
  otherNonCurrentLiab: 0,
  paidIn: 3_000_000,
  retained: 1_400_000,
};

export function BalanceSheet() {
  const [v, setV] = useState<BalanceInput>(example);
  const [cur, setCur] = useState<Currency>("BDT");
  const r = useMemo(() => balanceSheet(v), [v]);
  const f = (k: keyof BalanceInput) => (n: number) => setV((s) => ({ ...s, [k]: n }));
  const m = (n: number) => money(n, cur);

  const crTone = r.currentRatio >= 1.5 ? "good" : r.currentRatio < 1 ? "bad" : "default";
  const deTone = r.debtToEquity <= 1 ? "good" : r.debtToEquity > 2 ? "bad" : "default";

  return (
    <div className="grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
      <div className="grid gap-4">
        <Panel title="Assets" action={<CurrencySwitch value={cur} onChange={setCur} />}>
          <p className="mb-3 text-[12.5px] tracking-[0.08em] text-muted uppercase">Current</p>
          <div className="grid gap-4 sm:grid-cols-2">
            <NumberField label="Cash & bank" value={v.cash} onChange={f("cash")} currency={cur} />
            <NumberField label="Accounts receivable" value={v.receivables} onChange={f("receivables")} currency={cur} />
            <NumberField label="Inventory" value={v.inventory} onChange={f("inventory")} currency={cur} />
            <NumberField label="Other current assets" value={v.otherCurrent} onChange={f("otherCurrent")} currency={cur} />
          </div>
          <p className="mt-6 mb-3 text-[12.5px] tracking-[0.08em] text-muted uppercase">Non-current</p>
          <div className="grid gap-4 sm:grid-cols-2">
            <NumberField label="Property, plant & equipment" value={v.ppe} onChange={f("ppe")} currency={cur} />
            <NumberField label="Intangibles" value={v.intangibles} onChange={f("intangibles")} currency={cur} />
            <NumberField label="Other non-current" value={v.otherNonCurrent} onChange={f("otherNonCurrent")} currency={cur} />
          </div>
        </Panel>
        <Panel title="Liabilities & equity" action={<ResetButton onClick={() => setV(example)} />}>
          <p className="mb-3 text-[12.5px] tracking-[0.08em] text-muted uppercase">Current liabilities</p>
          <div className="grid gap-4 sm:grid-cols-2">
            <NumberField label="Accounts payable" value={v.payables} onChange={f("payables")} currency={cur} />
            <NumberField label="Short-term debt" value={v.shortDebt} onChange={f("shortDebt")} currency={cur} />
            <NumberField label="Accrued expenses" value={v.accrued} onChange={f("accrued")} currency={cur} />
          </div>
          <p className="mt-6 mb-3 text-[12.5px] tracking-[0.08em] text-muted uppercase">Non-current liabilities</p>
          <div className="grid gap-4 sm:grid-cols-2">
            <NumberField label="Long-term debt" value={v.longDebt} onChange={f("longDebt")} currency={cur} />
            <NumberField label="Other non-current" value={v.otherNonCurrentLiab} onChange={f("otherNonCurrentLiab")} currency={cur} />
          </div>
          <p className="mt-6 mb-3 text-[12.5px] tracking-[0.08em] text-muted uppercase">Equity</p>
          <div className="grid gap-4 sm:grid-cols-2">
            <NumberField label="Paid-in capital" value={v.paidIn} onChange={f("paidIn")} currency={cur} />
            <NumberField label="Retained earnings" value={v.retained} onChange={f("retained")} currency={cur} hint="Use a negative number for accumulated losses" />
          </div>
        </Panel>
      </div>

      <div className="grid content-start gap-4 lg:sticky lg:top-28">
        <Panel title="Your balance sheet">
          {r.balanced ? (
            <Callout tone="good">
              <strong className="font-medium">Balanced.</strong> Total assets equal liabilities plus equity ({m(r.totalAssets)}).
            </Callout>
          ) : (
            <Callout tone="warn">
              <strong className="font-medium">Doesn&apos;t balance yet.</strong> Assets are {r.difference > 0 ? "higher" : "lower"} than liabilities + equity by{" "}
              {money(Math.abs(r.difference), cur, false)}. Check for a missing item, or adjust retained earnings.
            </Callout>
          )}
          <div className="mt-5 grid grid-cols-2 gap-3">
            <Metric label="Total assets" value={m(r.totalAssets)} big />
            <Metric label="Liabilities + equity" value={m(r.totalLE)} big />
          </div>
          <div className="mt-6 grid gap-5">
            <div>
              <p className="mb-2 text-[13px] text-muted">What the business owns</p>
              <StackBar
                format={m}
                parts={[
                  { label: "Current", value: r.currentAssets, color: "var(--accent)" },
                  { label: "Non-current", value: r.nonCurrentAssets, color: "#c776b5" },
                ]}
              />
            </div>
            <div>
              <p className="mb-2 text-[13px] text-muted">How it&apos;s funded</p>
              <StackBar
                format={m}
                parts={[
                  { label: "Current liabilities", value: r.currentLiab, color: "#531f55" },
                  { label: "Long-term liabilities", value: r.nonCurrentLiab, color: "#7a4a75" },
                  { label: "Equity", value: r.equity, color: "var(--accent)" },
                ]}
              />
            </div>
          </div>
        </Panel>
        <Panel title="Key ratios">
          <div className="grid grid-cols-2 gap-3">
            <Metric label="Current ratio" value={ratio(r.currentRatio)} sub="Healthy: 1.5× or more" tone={crTone} />
            <Metric label="Quick ratio" value={ratio(r.quickRatio)} sub="Excludes inventory; aim for 1× or more" tone={r.quickRatio >= 1 ? "good" : "bad"} />
            <Metric label="Debt-to-equity" value={ratio(r.debtToEquity)} sub="Lenders prefer under 1–2×" tone={deTone} />
            <Metric label="Working capital" value={m(r.workingCapital)} sub={`Equity ratio ${pct(r.equityRatio * 100)}`} tone={r.workingCapital >= 0 ? "good" : "bad"} />
          </div>
        </Panel>
      </div>
    </div>
  );
}
