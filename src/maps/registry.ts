import type { MapDefinition } from "./types";
import { GDP_PPP_2026 } from "./gdpPpp";
import { GDP_PPP_PER_CAPITA_2026 } from "./gdpPppPerCapita";
import { GDP_NOMINAL_MAP } from "./gdpNominal";
import { GDP_NOMINAL_PER_CAPITA_MAP } from "./gdpNominalPerCapita";

// Registration order = dropdown order.
export const MAPS: MapDefinition[] = [
  GDP_PPP_2026,
  GDP_PPP_PER_CAPITA_2026,
  GDP_NOMINAL_MAP,
  GDP_NOMINAL_PER_CAPITA_MAP,
];

export function findMap(id: string): MapDefinition | undefined {
  return MAPS.find((m) => m.id === id);
}
