// Helpers shared across multiple MapDefinitions.
import { CURRENCIES } from "../data/currencies";

export function currencyField(iso3: string): { label: string; value: string } | null {
  const cur = CURRENCIES[iso3];
  if (!cur) return null;
  return { label: "Currency", value: `${cur.name} (${cur.code})` };
}

export function formatMillionsUSD(millions: number): string {
  if (millions >= 1_000_000) return `$${(millions / 1_000_000).toFixed(2)}T`;
  if (millions >= 1_000) return `$${(millions / 1_000).toFixed(1)}B`;
  return `$${millions.toFixed(0)}M`;
}

export function formatPopulation(p: number): string {
  if (p >= 1_000_000_000) return `${(p / 1_000_000_000).toFixed(2)}B`;
  if (p >= 1_000_000) return `${(p / 1_000_000).toFixed(1)}M`;
  if (p >= 1_000) return `${(p / 1_000).toFixed(1)}K`;
  return p.toString();
}

export function formatUSDPerCapita(v: number): string {
  if (v >= 1000) return `$${(v / 1000).toFixed(1)}K`;
  return `$${v.toFixed(0)}`;
}

// Eight-step Viridis palette (low → high), inverted in our maps so the largest
// values get the brightest colour. Shared across all GDP indicators for
// consistent visual language.
export const VIRIDIS_8_HIGH_TO_LOW = [
  "#fde725",
  "#b5de2b",
  "#6ece58",
  "#35b779",
  "#1f9e89",
  "#26828e",
  "#31688e",
  "#3e4989",
] as const;

// Ten-step Viridis. Used by per-capita maps which need finer resolution at
// the top to separate the $80K / $100K / $150K bands.
export const VIRIDIS_10_HIGH_TO_LOW = [
  "#fde725",
  "#b5de2b",
  "#6ece58",
  "#35b779",
  "#1f9e89",
  "#26828e",
  "#31688e",
  "#3e4989",
  "#482878",
  "#440154",
] as const;
