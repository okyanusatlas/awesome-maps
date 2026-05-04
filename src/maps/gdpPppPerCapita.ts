import type { MapDefinition, Tier } from "./types";
import {
  currencyField,
  formatMillionsUSD,
  formatPopulation,
  formatUSDPerCapita,
  VIRIDIS_10_HIGH_TO_LOW,
} from "./shared";

const C = VIRIDIS_10_HIGH_TO_LOW;

// Ten tiers — extended at the top end to separate Singapore/Luxembourg/
// Liechtenstein/Macao tier from the rest of the high-income club.
const TIERS: Tier[] = [
  { min: 150_000, max: Infinity,  label: "$150K+",         color: C[0] },
  { min: 100_000, max: 150_000,   label: "$100K – $150K",  color: C[1] },
  { min:  80_000, max: 100_000,   label: "$80K – $100K",   color: C[2] },
  { min:  60_000, max:  80_000,   label: "$60K – $80K",    color: C[3] },
  { min:  40_000, max:  60_000,   label: "$40K – $60K",    color: C[4] },
  { min:  25_000, max:  40_000,   label: "$25K – $40K",    color: C[5] },
  { min:  15_000, max:  25_000,   label: "$15K – $25K",    color: C[6] },
  { min:   8_000, max:  15_000,   label: "$8K – $15K",     color: C[7] },
  { min:   4_000, max:   8_000,   label: "$4K – $8K",      color: C[8] },
  { min: -Infinity, max:  4_000,  label: "Below $4K",      color: C[9] },
];

function perCapita(gdpMillions: number, pop: number): number {
  return (gdpMillions * 1_000_000) / pop;
}

export const GDP_PPP_PER_CAPITA_2026: MapDefinition = {
  id: "gdp-ppp-per-capita-imf-2026",
  label: "GDP (PPP) per capita — IMF 2026",
  unit: "Purchasing Power Parity output per resident, current international $",
  getValue: (c) => {
    if (c.gdpPpp2026 == null || c.population == null || c.population <= 0) return null;
    return perCapita(c.gdpPpp2026, c.population);
  },
  formatValue: formatUSDPerCapita,
  tiers: TIERS,
  noDataColor: "#2a2f3a",
  popupFields: (c) => {
    const fields = [];
    if (c.capital) fields.push({ label: "Capital", value: c.capital });
    const cur = currencyField(c.iso3);
    if (cur) fields.push(cur);
    if (c.gdpPpp2026 != null && c.population != null && c.population > 0) {
      fields.push({
        label: "GDP (PPP) per capita",
        value: formatUSDPerCapita(perCapita(c.gdpPpp2026, c.population)),
      });
    }
    if (c.gdpPpp2026 != null) {
      fields.push({ label: "GDP (PPP) 2026", value: formatMillionsUSD(c.gdpPpp2026) });
    }
    if (c.population != null) {
      fields.push({ label: "Population", value: formatPopulation(c.population) });
    }
    return fields;
  },
};
