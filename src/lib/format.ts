export type Currency = "BDT" | "USD";

export const currencySymbol: Record<Currency, string> = { BDT: "৳", USD: "$" };

/** Compact money: ৳1.2M, $350K, ৳12,500 */
export function money(value: number, currency: Currency = "BDT", compact = true): string {
  if (!Number.isFinite(value)) return "—";
  const sign = value < 0 ? "−" : "";
  const abs = Math.abs(value);
  const sym = currencySymbol[currency];
  if (compact && abs >= 1_000_000_000) return `${sign}${sym}${trim(abs / 1_000_000_000)}B`;
  if (compact && abs >= 1_000_000) return `${sign}${sym}${trim(abs / 1_000_000)}M`;
  if (compact && abs >= 100_000) return `${sign}${sym}${trim(abs / 1_000)}K`;
  return `${sign}${sym}${Math.round(abs).toLocaleString("en-US")}`;
}

function trim(n: number): string {
  return n >= 100 ? n.toFixed(0) : n >= 10 ? n.toFixed(1).replace(/\.0$/, "") : n.toFixed(2).replace(/0$/, "").replace(/\.0$/, "");
}

export function pct(value: number, digits = 1): string {
  if (!Number.isFinite(value)) return "—";
  return `${value.toFixed(digits).replace(/\.0$/, "")}%`;
}

export function ratio(value: number, digits = 2): string {
  if (!Number.isFinite(value)) return "—";
  return `${value.toFixed(digits)}×`;
}

export function num(v: string | number): number {
  const n = typeof v === "number" ? v : parseFloat(String(v).replace(/,/g, ""));
  return Number.isFinite(n) ? n : 0;
}

export const monthLabel = (i: number) => `M${i + 1}`;
