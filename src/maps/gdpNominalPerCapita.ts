import type { MapDefinition, Tier } from "./types";
import { GDP_NOMINAL_2026 } from "../data/gdpNominal2026";
import {
  currencyField,
  formatMillionsUSD,
  formatPopulation,
  formatUSDPerCapita,
  VIRIDIS_10_HIGH_TO_LOW,
} from "./shared";

const C = VIRIDIS_10_HIGH_TO_LOW;

// Ten tiers tuned for nominal per-capita: Luxembourg/Liechtenstein push above
// $150K while the long tail stretches into very-low-income economies.
const TIERS: Tier[] = [
  { min: 150_000, max: Infinity,  label: "$150K+",         color: C[0] },
  { min: 100_000, max: 150_000,   label: "$100K – $150K",  color: C[1] },
  { min:  70_000, max: 100_000,   label: "$70K – $100K",   color: C[2] },
  { min:  50_000, max:  70_000,   label: "$50K – $70K",    color: C[3] },
  { min:  30_000, max:  50_000,   label: "$30K – $50K",    color: C[4] },
  { min:  15_000, max:  30_000,   label: "$15K – $30K",    color: C[5] },
  { min:   8_000, max:  15_000,   label: "$8K – $15K",     color: C[6] },
  { min:   4_000, max:   8_000,   label: "$4K – $8K",      color: C[7] },
  { min:   2_000, max:   4_000,   label: "$2K – $4K",      color: C[8] },
  { min: -Infinity, max:  2_000,  label: "Below $2K",      color: C[9] },
];

function perCapita(nom: number, pop: number): number {
  return (nom * 1_000_000) / pop;
}

export const GDP_NOMINAL_PER_CAPITA_MAP: MapDefinition = {
  id: "gdp-nominal-per-capita-imf-2026",
  label: "GDP (nominal) per capita — IMF 2026",
  unit: "Output per resident at market exchange rates, current USD",
  getValue: (c) => {
    const nom = GDP_NOMINAL_2026[c.iso3];
    if (nom == null || c.population == null || c.population <= 0) return null;
    return perCapita(nom, c.population);
  },
  formatValue: formatUSDPerCapita,
  tiers: TIERS,
  noDataColor: "#2a2f3a",
  popupFields: (c) => {
    const fields = [];
    if (c.capital) fields.push({ label: "Capital", value: c.capital });
    const cur = currencyField(c.iso3);
    if (cur) fields.push(cur);
    const nom = GDP_NOMINAL_2026[c.iso3];
    if (nom != null && c.population != null && c.population > 0) {
      fields.push({
        label: "GDP (nominal) per capita",
        value: formatUSDPerCapita(perCapita(nom, c.population)),
      });
    }
    if (nom != null) {
      fields.push({ label: "GDP (nominal) 2026", value: formatMillionsUSD(nom) });
    }
    if (c.population != null) {
      fields.push({ label: "Population", value: formatPopulation(c.population) });
    }
    return fields;
  },
};
