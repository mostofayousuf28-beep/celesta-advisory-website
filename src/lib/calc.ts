// Pure calculation logic for the business tools. Kept separate so it can be tested.

/* ---------------- Balance sheet ---------------- */
export type BalanceInput = {
  cash: number;
  receivables: number;
  inventory: number;
  otherCurrent: number;
  ppe: number;
  intangibles: number;
  otherNonCurrent: number;
  payables: number;
  shortDebt: number;
  accrued: number;
  longDebt: number;
  otherNonCurrentLiab: number;
  paidIn: number;
  retained: number;
};

export function balanceSheet(i: BalanceInput) {
  const currentAssets = i.cash + i.receivables + i.inventory + i.otherCurrent;
  const nonCurrentAssets = i.ppe + i.intangibles + i.otherNonCurrent;
  const totalAssets = currentAssets + nonCurrentAssets;
  const currentLiab = i.payables + i.shortDebt + i.accrued;
  const nonCurrentLiab = i.longDebt + i.otherNonCurrentLiab;
  const totalLiab = currentLiab + nonCurrentLiab;
  const equity = i.paidIn + i.retained;
  const totalLE = totalLiab + equity;
  const difference = totalAssets - totalLE;
  const totalDebt = i.shortDebt + i.longDebt;
  return {
    currentAssets,
    nonCurrentAssets,
    totalAssets,
    currentLiab,
    nonCurrentLiab,
    totalLiab,
    equity,
    totalLE,
    difference,
    balanced: Math.abs(difference) < 0.5,
    workingCapital: currentAssets - currentLiab,
    currentRatio: currentLiab > 0 ? currentAssets / currentLiab : NaN,
    quickRatio: currentLiab > 0 ? (currentAssets - i.inventory) / currentLiab : NaN,
    debtToEquity: equity !== 0 ? totalDebt / equity : NaN,
    equityRatio: totalAssets > 0 ? equity / totalAssets : NaN,
  };
}

/* ---------------- Cash flow ---------------- */
export type CashFlowInput = {
  openingCash: number;
  revenue: number; // monthly, month 1
  growth: number; // % per month
  collectionLag: number; // months before revenue is received (0-2)
  variableCost: number; // % of revenue
  fixedCost: number; // monthly
  fixedGrowth: number; // % per month
  oneOffAmount: number;
  oneOffMonth: number; // 1-based, 0 = none
  funding: number;
  fundingMonth: number; // 1-based, 0 = none
  months: number;
};

export type CashFlowRow = { month: number; revenue: number; inflow: number; outflow: number; net: number; closing: number };

export function cashFlow(i: CashFlowInput) {
  const rows: CashFlowRow[] = [];
  let cash = i.openingCash;
  const revenues: number[] = [];
  for (let m = 0; m < i.months; m++) {
    const revenue = i.revenue * Math.pow(1 + i.growth / 100, m);
    revenues.push(revenue);
    const collected = m - i.collectionLag >= 0 ? revenues[m - i.collectionLag] : 0;
    const funding = i.fundingMonth === m + 1 ? i.funding : 0;
    const inflow = collected + funding;
    const fixed = i.fixedCost * Math.pow(1 + i.fixedGrowth / 100, m);
    const variable = revenue * (i.variableCost / 100);
    const oneOff = i.oneOffMonth === m + 1 ? i.oneOffAmount : 0;
    const outflow = fixed + variable + oneOff;
    const net = inflow - outflow;
    cash += net;
    rows.push({ month: m + 1, revenue, inflow, outflow, net, closing: cash });
  }
  const lowest = rows.reduce((a, b) => (b.closing < a.closing ? b : a), rows[0]);
  const firstNegative = rows.find((r) => r.closing < 0);
  const totalIn = rows.reduce((s, r) => s + r.inflow, 0);
  const totalOut = rows.reduce((s, r) => s + r.outflow, 0);
  return { rows, lowest, firstNegative, closing: rows[rows.length - 1]?.closing ?? i.openingCash, totalIn, totalOut };
}

/* ---------------- Valuation ---------------- */
export type Stage = "idea" | "preseed" | "seed" | "seriesA";
export const stageInfo: Record<Stage, { label: string; low: number; high: number; dilution: [number, number] }> = {
  // Indicative USD pre-money ranges for South & Southeast Asian startups
  idea: { label: "Idea / prototype", low: 150_000, high: 500_000, dilution: [5, 15] },
  preseed: { label: "Pre-seed (MVP, early users)", low: 400_000, high: 1_500_000, dilution: [10, 20] },
  seed: { label: "Seed (traction, revenue)", low: 1_500_000, high: 5_000_000, dilution: [15, 25] },
  seriesA: { label: "Series A (proven growth)", low: 5_000_000, high: 20_000_000, dilution: [15, 25] },
};

export type ValuationInput = {
  stage: Stage;
  arr: number; // annual revenue run-rate
  growth: number; // yearly growth %
  multiple: number; // base revenue multiple for the sector
  raise: number;
  equity: number; // % offered
  teamScore: number; // 1-5
  marketScore: number; // 1-5
  tractionScore: number; // 1-5
};

export function valuation(i: ValuationInput) {
  // 1) Revenue multiple, adjusted for growth (every 50% growth above 50% adds 1x, capped)
  const growthAdj = Math.max(-0.5, Math.min(1.5, (i.growth - 50) / 100));
  const effMultiple = Math.max(0.5, i.multiple * (1 + growthAdj));
  const revenueMethod = i.arr > 0 ? i.arr * effMultiple : NaN;

  // 2) Stage benchmark, positioned by a qualitative scorecard (1–5 each)
  const s = stageInfo[i.stage];
  const score = (i.teamScore + i.marketScore + i.tractionScore - 3) / 12; // 0..1
  const stageMethod = s.low + (s.high - s.low) * score;

  // 3) Round-implied: what the raise and equity on offer imply
  const postFromRaise = i.equity > 0 ? i.raise / (i.equity / 100) : NaN;
  const preFromRaise = Number.isFinite(postFromRaise) ? postFromRaise - i.raise : NaN;

  const methods = [revenueMethod, stageMethod, preFromRaise].filter((v) => Number.isFinite(v) && v > 0) as number[];
  const mid = methods.length ? methods.reduce((a, b) => a + b, 0) / methods.length : NaN;
  const low = methods.length ? Math.min(...methods) : NaN;
  const high = methods.length ? Math.max(...methods) : NaN;
  const postMoney = mid + i.raise;
  const impliedDilution = postMoney > 0 ? (i.raise / postMoney) * 100 : NaN;
  return { revenueMethod, stageMethod, preFromRaise, postFromRaise, effMultiple, low, mid, high, postMoney, impliedDilution, typicalDilution: s.dilution };
}

/* ---------------- Resource planner ---------------- */
export type Role = { id: string; title: string; count: number; salary: number; start: number };
export type ResourceInput = { roles: Role[]; overhead: number; toolsPerHead: number; raisePct: number; months: number; budget: number };

export function resourcePlan(i: ResourceInput) {
  const rows = [];
  let cumulative = 0;
  for (let m = 1; m <= i.months; m++) {
    let headcount = 0;
    let payroll = 0;
    for (const r of i.roles) {
      if (m >= r.start) {
        const yearsIn = Math.floor((m - r.start) / 12);
        headcount += r.count;
        payroll += r.count * r.salary * Math.pow(1 + i.raisePct / 100, yearsIn);
      }
    }
    const overhead = payroll * (i.overhead / 100);
    const toolsCost = headcount * i.toolsPerHead;
    const total = payroll + overhead + toolsCost;
    cumulative += total;
    rows.push({ month: m, headcount, payroll, overhead, tools: toolsCost, total, cumulative });
  }
  const last = rows[rows.length - 1];
  const peak = rows.reduce((a, b) => (b.total > a.total ? b : a), rows[0]);
  const byRole = i.roles.map((r) => {
    let cost = 0;
    for (let m = 1; m <= i.months; m++) {
      if (m >= r.start) cost += r.count * r.salary * Math.pow(1 + i.raisePct / 100, Math.floor((m - r.start) / 12)) * (1 + i.overhead / 100) + r.count * i.toolsPerHead;
    }
    return { id: r.id, title: r.title, cost };
  });
  const overBudgetMonth = i.budget > 0 ? rows.find((r) => r.cumulative > i.budget) : undefined;
  return { rows, total: last?.cumulative ?? 0, endHeadcount: last?.headcount ?? 0, peak, byRole, overBudgetMonth };
}

/* ---------------- P&L ---------------- */
export type PLInput = {
  revenue: number; // monthly
  growth: number; // % per month
  cogs: number; // % of revenue
  salaries: number;
  marketing: number;
  rent: number;
  other: number;
  taxRate: number; // % on positive profit
  cash: number;
};

export function profitAndLoss(i: PLInput) {
  const grossProfit = i.revenue * (1 - i.cogs / 100);
  const grossMargin = i.revenue > 0 ? (grossProfit / i.revenue) * 100 : NaN;
  const opex = i.salaries + i.marketing + i.rent + i.other;
  const ebit = grossProfit - opex;
  const tax = ebit > 0 ? ebit * (i.taxRate / 100) : 0;
  const net = ebit - tax;
  const netMargin = i.revenue > 0 ? (net / i.revenue) * 100 : NaN;
  const burn = net < 0 ? -net : 0;
  const gmRatio = 1 - i.cogs / 100;
  const breakEvenRevenue = gmRatio > 0 ? opex / gmRatio : NaN;

  // Month-by-month simulation with growth for runway and break-even timing
  let cash = i.cash;
  let runwayMonths: number | null = null;
  let breakEvenMonth: number | null = net >= 0 ? 0 : null;
  const series: { month: number; revenue: number; net: number; cash: number }[] = [];
  for (let m = 0; m < 60; m++) {
    const rev = i.revenue * Math.pow(1 + i.growth / 100, m);
    const gp = rev * gmRatio;
    const e = gp - opex;
    const n = e - (e > 0 ? e * (i.taxRate / 100) : 0);
    cash += n;
    if (m < 24) series.push({ month: m + 1, revenue: rev, net: n, cash });
    if (breakEvenMonth === null && n >= 0) breakEvenMonth = m + 1;
    if (runwayMonths === null && cash < 0) {
      const before = cash - n; // cash at start of this month (>= 0)
      runwayMonths = before <= 0 ? m : m + before / -n; // fractional months survived
    }
  }
  const simpleRunway = burn > 0 ? i.cash / burn : Infinity;
  return {
    grossProfit,
    grossMargin,
    opex,
    ebit,
    tax,
    net,
    netMargin,
    burn,
    breakEvenRevenue,
    simpleRunway,
    runwayMonths, // null = never runs out within 5 years
    breakEvenMonth, // null = not within 5 years
    series,
    annualRevenue: i.revenue * 12,
    annualNet: net * 12,
  };
}
