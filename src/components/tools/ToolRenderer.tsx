"use client";

import { IdeaGenerator } from "./IdeaGenerator";
import { BalanceSheet } from "./BalanceSheet";
import { CashFlow } from "./CashFlow";
import { Valuation } from "./Valuation";
import { ResourcePlanner } from "./ResourcePlanner";
import { PLCalculator } from "./PLCalculator";

const map: Record<string, () => React.JSX.Element> = {
  "startup-idea-generator": IdeaGenerator,
  "balance-sheet-generator": BalanceSheet,
  "cash-flow-forecaster": CashFlow,
  "valuation-calculator": Valuation,
  "resource-planner": ResourcePlanner,
  "pl-calculator": PLCalculator,
};

export function ToolRenderer({ slug }: { slug: string }) {
  const C = map[slug];
  return C ? <C /> : null;
}
