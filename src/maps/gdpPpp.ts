import type { MapDefinition, Tier } from "./types";
import {
  currencyField,
  formatMillionsUSD,
  formatPopulation,
  formatUSDPerCapita,
  VIRIDIS_8_HIGH_TO_LOW,
} from "./shared";

const C = VIRIDIS_8_HIGH_TO_LOW;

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

export const GDP_PPP_2026: MapDefinition = {
  id: "gdp-ppp-imf-2026",
  label: "GDP (PPP) — IMF 2026",
  unit: "GDP at Purchasing Power Parity, IMF Oct 2025 estimate for 2026",
  getValue: (c) => (c.gdpPpp2026 != null ? c.gdpPpp2026 : null),
  formatValue: formatMillionsUSD,
  tiers: TIERS,
  noDataColor: "#2a2f3a",
  popupFields: (c) => {
    const fields = [];
    if (c.capital) fields.push({ label: "Capital", value: c.capital });
    const cur = currencyField(c.iso3);
    if (cur) fields.push(cur);
    if (c.gdpPpp2026 != null) {
      fields.push({ label: "GDP (PPP) 2026", value: formatMillionsUSD(c.gdpPpp2026) });
    }
    if (c.population != null) {
      fields.push({ label: "Population", value: formatPopulation(c.population) });
    }
    if (c.gdpPpp2026 != null && c.population != null && c.population > 0) {
      const perCapita = (c.gdpPpp2026 * 1_000_000) / c.population;
      fields.push({ label: "GDP (PPP) per capita", value: formatUSDPerCapita(perCapita) });
    }
    return fields;
  },
};
