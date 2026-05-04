import type { MapDefinition, Tier } from "./types";
import { GDP_NOMINAL_2026 } from "../data/gdpNominal2026";
import {
  currencyField,
  formatMillionsUSD,
  formatPopulation,
  formatUSDPerCapita,
  VIRIDIS_8_HIGH_TO_LOW,
} from "./shared";

const C = VIRIDIS_8_HIGH_TO_LOW;

// Nominal totals — same scale axis as PPP totals so the eye reads consistent
// tier breakpoints across the two GDP indicators.
const TIERS: Tier[] = [
  { min: 20_000_000, max: Infinity,    label: "$20T+",         color: C[0] },
  { min: 10_000_000, max: 20_000_000,  label: "$10T – $20T",   color: C[1] },
  { min:  5_000_000, max: 10_000_000,  label: "$5T – $10T",    color: C[2] },
  { min:  2_000_000, max:  5_000_000,  label: "$2T – $5T",     color: C[3] },
  { min:  1_000_000, max:  2_000_000,  label: "$1T – $2T",     color: C[4] },
  { min:    500_000, max:  1_000_000,  label: "$500B – $1T",   color: C[5] },
  { min:    100_000, max:    500_000,  label: "$100B – $500B", color: C[6] },
  { min: -Infinity,  max:    100_000,  label: "Below $100B",   color: C[7] },
];

export const GDP_NOMINAL_MAP: MapDefinition = {
  id: "gdp-nominal-imf-2026",
  label: "GDP (nominal) — IMF 2026",
  unit: "GDP at market exchange rates, IMF Oct 2025 estimate for 2026",
  getValue: (c) => GDP_NOMINAL_2026[c.iso3] ?? null,
  formatValue: formatMillionsUSD,
  tiers: TIERS,
  noDataColor: "#2a2f3a",
  popupFields: (c) => {
    const fields = [];
    if (c.capital) fields.push({ label: "Capital", value: c.capital });
    const cur = currencyField(c.iso3);
    if (cur) fields.push(cur);
    const nom = GDP_NOMINAL_2026[c.iso3];
    if (nom != null) {
      fields.push({ label: "GDP (nominal) 2026", value: formatMillionsUSD(nom) });
    }
    if (c.population != null) {
      fields.push({ label: "Population", value: formatPopulation(c.population) });
    }
    if (nom != null && c.population != null && c.population > 0) {
      fields.push({
        label: "GDP (nominal) per capita",
        value: formatUSDPerCapita((nom * 1_000_000) / c.population),
      });
    }
    return fields;
  },
};
