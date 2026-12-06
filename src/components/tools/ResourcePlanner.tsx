"use client";

import { useMemo, useState } from "react";
import { BarChart, Callout, CurrencySwitch, Metric, NumberField, Panel, ResetButton, Segmented, Slider } from "./kit";
import { resourcePlan, type ResourceInput, type Role } from "@/lib/calc";
import { money, type Currency } from "@/lib/format";

const exampleRoles: Role[] = [
  { id: "r1", title: "Founders", count: 2, salary: 120_000, start: 1 },
  { id: "r2", title: "Software engineer", count: 2, salary: 110_000, start: 1 },
  { id: "r3", title: "Product designer", count: 1, salary: 80_000, start: 3 },
  { id: "r4", title: "Sales executive", count: 2, salary: 55_000, start: 4 },
  { id: "r5", title: "Customer success", count: 1, salary: 45_000, start: 7 },
];

const example: ResourceInput = { roles: exampleRoles, overhead: 15, toolsPerHead: 4_000, raisePct: 10, months: 12, budget: 15_000_000 };

let uid = 10;

export function ResourcePlanner() {
  const [v, setV] = useState<ResourceInput>(example);
  const [cur, setCur] = useState<Currency>("BDT");
  const r = useMemo(() => resourcePlan(v), [v]);
  const m = (n: number) => money(n, cur);
  const set = (k: keyof ResourceInput) => (n: number) => setV((s) => ({ ...s, [k]: n }));
  const setRole = (id: string, patch: Partial<Role>) => setV((s) => ({ ...s, roles: s.roles.map((x) => (x.id === id ? { ...x, ...patch } : x)) }));
  const addRole = () => setV((s) => ({ ...s, roles: [...s.roles, { id: `r${uid++}`, title: "New role", count: 1, salary: 60_000, start: 1 }] }));
  const removeRole = (id: string) => setV((s) => ({ ...s, roles: s.roles.filter((x) => x.id !== id) }));

  return (
    <div className="grid gap-4">
      <Panel
        title="Team plan"
        action={
          <div className="flex items-center gap-4">
            <ResetButton onClick={() => setV(example)} />
            <CurrencySwitch value={cur} onChange={setCur} />
          </div>
        }
      >
        <div className="hidden grid-cols-[1.6fr_0.6fr_1fr_0.7fr_36px] gap-3 px-1 pb-2 text-[12.5px] text-muted md:grid">
          <span>Role</span>
          <span>People</span>
          <span>Monthly salary (each)</span>
          <span>Start month</span>
          <span />
        </div>
        <div className="grid gap-3">
          {v.roles.map((role) => (
            <div key={role.id} className="grid grid-cols-2 gap-3 rounded-xl border border-line bg-surface-2/50 p-3 md:grid-cols-[1.6fr_0.6fr_1fr_0.7fr_36px] md:border-0 md:bg-transparent md:p-0">
              <input aria-label="Role" className="field col-span-2 md:col-span-1" value={role.title} onChange={(e) => setRole(role.id, { title: e.target.value })} />
              <input aria-label="People" type="number" min={0} className="field" value={role.count} onChange={(e) => setRole(role.id, { count: parseFloat(e.target.value) || 0 })} />
              <input aria-label="Monthly salary" type="number" min={0} className="field" value={role.salary} onChange={(e) => setRole(role.id, { salary: parseFloat(e.target.value) || 0 })} />
              <input aria-label="Start month" type="number" min={1} max={24} className="field" value={role.start} onChange={(e) => setRole(role.id, { start: Math.max(1, parseFloat(e.target.value) || 1) })} />
              <button type="button" onClick={() => removeRole(role.id)} aria-label={`Remove ${role.title}`} className="flex h-[42px] items-center justify-center rounded-xl border border-line text-muted hover:text-rose-500">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>
          ))}
        </div>
        <button type="button" onClick={addRole} className="mt-4 inline-flex items-center gap-2 rounded-xl border border-dashed border-line px-4 py-2.5 text-[14px] font-medium text-accent hover:bg-accent-soft">
          + Add role
        </button>
        <div className="mt-7 grid gap-5 border-t border-line pt-6 md:grid-cols-4">
          <Slider label="Benefits & overhead" value={v.overhead} onChange={set("overhead")} min={0} max={50} format={(x) => `${x}% of salary`} />
          <NumberField label="Tools & equipment per person / month" value={v.toolsPerHead} onChange={set("toolsPerHead")} currency={cur} />
          <Slider label="Annual raise" value={v.raisePct} onChange={set("raisePct")} min={0} max={30} format={(x) => `${x}%`} />
          <NumberField label="Total budget for the period" value={v.budget} onChange={set("budget")} currency={cur} hint="Optional" />
        </div>
        <div className="mt-5 max-w-[340px]">
          <Segmented
            label="Planning horizon"
            value={v.months}
            onChange={set("months")}
            options={[
              { value: 12, label: "12 months" },
              { value: 18, label: "18 months" },
              { value: 24, label: "24 months" },
            ]}
          />
        </div>
      </Panel>

      <div className="grid gap-4 lg:grid-cols-[1.3fr_0.7fr]">
        <Panel title="Monthly team cost">
          <BarChart data={r.rows.map((x) => x.total)} format={m} />
          <div className="mt-4 flex flex-wrap gap-2">
            {r.rows.map((x) => (
              <span key={x.month} className="rounded-lg bg-surface-2 px-2 py-1 text-[11.5px] text-muted tnum" title={`Month ${x.month}`}>
                M{x.month}: <span className="text-fg">{x.headcount}</span>
              </span>
            ))}
          </div>
          <p className="mt-2 text-[12.5px] text-muted">Headcount by month</p>
        </Panel>
        <div className="grid content-start gap-4">
          <div className="grid grid-cols-2 gap-3">
            <Metric label={`Total cost, ${v.months} months`} value={m(r.total)} tone="accent" />
            <Metric label="Headcount at end" value={String(r.endHeadcount)} />
            <Metric label="Peak monthly cost" value={m(r.peak?.total ?? 0)} sub={`Month ${r.peak?.month ?? "-"}`} />
            <Metric label="Avg. per month" value={m(r.total / v.months)} />
          </div>
          {v.budget > 0 &&
            (r.overBudgetMonth ? (
              <Callout tone="warn">
                <strong className="font-medium">Over budget in month {r.overBudgetMonth.month}.</strong> The plan costs {m(r.total - v.budget)} more than the budget. Try
                delaying a hire or phasing roles.
              </Callout>
            ) : (
              <Callout tone="good">
                <strong className="font-medium">Within budget</strong> with {m(v.budget - r.total)} to spare.
              </Callout>
            ))}
          <Panel title="Cost by role">
            <ul className="grid gap-3">
              {r.byRole
                .slice()
                .sort((a, b) => b.cost - a.cost)
                .map((x) => (
                  <li key={x.id}>
                    <div className="flex justify-between text-[14px]">
                      <span>{x.title}</span>
                      <span className="font-medium tnum">{m(x.cost)}</span>
                    </div>
                    <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-surface-3">
                      <div className="h-full rounded-full bg-accent" style={{ width: `${r.total > 0 ? (x.cost / r.total) * 100 : 0}%` }} />
                    </div>
                  </li>
                ))}
            </ul>
          </Panel>
        </div>
      </div>
    </div>
  );
}
