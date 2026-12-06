export type ToolMeta = {
  slug: string;
  name: string;
  short: string;
  description: string;
  outputs: string[];
  icon: "spark" | "scale" | "flow" | "gem" | "people" | "chart";
};

export const tools: ToolMeta[] = [
  {
    slug: "startup-idea-generator",
    name: "Startup Idea Generator",
    short: "Spin up a startup idea with a problem, customer, model and first step.",
    description:
      "Pick an industry and a customer, or leave it to chance. You get a startup idea framed the way investors think: the problem, who pays, how it makes money and how to test it this week.",
    outputs: ["Problem & customer", "Revenue model", "First validation step"],
    icon: "spark",
  },
  {
    slug: "balance-sheet-generator",
    name: "Balance Sheet Generator",
    short: "See your assets, liabilities and equity, and whether they balance.",
    description:
      "Enter what the business owns and owes. The tool builds a clean balance sheet, checks that it balances and calculates the ratios lenders and investors look at first.",
    outputs: ["Balance check", "Current & quick ratio", "Debt-to-equity"],
    icon: "scale",
  },
  {
    slug: "cash-flow-forecaster",
    name: "Cash Flow Forecaster",
    short: "Forecast month-by-month cash and spot shortfalls early.",
    description:
      "Start with cash in the bank, revenue, growth and costs. The forecaster projects your cash position month by month and flags the month cash runs low, before it happens.",
    outputs: ["12–24 month cash curve", "Lowest cash point", "Shortfall warning"],
    icon: "flow",
  },
  {
    slug: "valuation-calculator",
    name: "Valuation Calculator",
    short: "Estimate a startup valuation range from stage, revenue and the raise.",
    description:
      "Combine three common methods (revenue multiple, stage benchmark and the round you're raising) into an indicative pre- and post-money range.",
    outputs: ["Valuation range", "Pre- & post-money", "Founder dilution"],
    icon: "gem",
  },
  {
    slug: "resource-planner",
    name: "Resource Planner",
    short: "Map hiring and team costs over time against your budget.",
    description:
      "Add the roles you plan to hire, when they start and what they cost. See headcount, monthly payroll and cumulative cost over 12 to 24 months, and whether it fits the budget.",
    outputs: ["Headcount timeline", "Monthly team cost", "Budget fit"],
    icon: "people",
  },
  {
    slug: "pl-calculator",
    name: "P&L Calculator",
    short: "Revenue, profit, burn rate, break-even and runway in one view.",
    description:
      "Enter revenue, cost of sales and operating expenses. Get gross and net profit, margins, burn rate, the revenue needed to break even, and how many months of runway you have.",
    outputs: ["Net profit & margins", "Burn rate & runway", "Break-even point"],
    icon: "chart",
  },
];

export const getTool = (slug: string) => tools.find((t) => t.slug === slug);
