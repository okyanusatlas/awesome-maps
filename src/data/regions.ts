import type { RegionId } from "./countries";
import { COUNTRIES } from "./countries";

// A region's projection config shapes how the map zooms when the user picks it.
// `rotate`/`center`/`scale` follow d3-geo conventions used by react-simple-maps.
export type RegionProjection = {
  rotate?: [number, number, number];
  center?: [number, number];
  scale: number; // unitless; tuned per region
};

export type Region = {
  id: RegionId | "WORLD";
  label: string;
  projection: RegionProjection;
};

export const REGIONS: Region[] = [
  {
    id: "WORLD",
    label: "World",
    projection: { rotate: [-10, 0, 0], scale: 155 },
  },
  {
    id: "AF",
    label: "Africa",
    projection: { center: [20, 2], scale: 380 },
  },
  {
    id: "EU",
    label: "Europe",
    projection: { center: [14, 48], scale: 980 },
  },
  {
    id: "AS",
    label: "Asia",
    projection: { center: [90, 35], scale: 380 },
  },
  {
    id: "NA",
    label: "North America",
    projection: { center: [-95, 42], scale: 360 },
  },
  {
    id: "SA",
    label: "South America",
    projection: { center: [-60, -20], scale: 440 },
  },
  {
    id: "OC",
    label: "Oceania",
    projection: { center: [150, -22], scale: 500 },
  },
];

// Set of ISO3 codes belonging to a region (or all countries for WORLD).
export function countriesInRegion(regionId: Region["id"]): Set<string> {
  if (regionId === "WORLD") {
    return new Set(COUNTRIES.map((c) => c.iso3));
  }
  return new Set(
    COUNTRIES.filter((c) => c.regions.includes(regionId)).map((c) => c.iso3),
  );
}
