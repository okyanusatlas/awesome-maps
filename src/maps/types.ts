import type { Country } from "../data/countries";

export type Tier = {
  // Inclusive lower bound. Use -Infinity for the "below all" tier.
  min: number;
  // Exclusive upper bound. Use Infinity for the "above all" tier.
  max: number;
  label: string;
  color: string;
};

export type PopupField = {
  label: string;
  value: string;
};

export type MapDefinition = {
  id: string;
  label: string;
  // What unit the legend should describe ("GDP (PPP), USD" etc).
  unit: string;
  // Resolves the country's value for the metric. Return null when missing.
  getValue: (country: Country) => number | null;
  // Formats the value for display in popup and tooltips.
  formatValue: (value: number) => string;
  // Tiers from lowest to highest.
  tiers: Tier[];
  // Color for countries with no data.
  noDataColor: string;
  // Extra fields to show in the popup beyond name + the headline value.
  popupFields: (country: Country) => PopupField[];
};

export function pickTierColor(tiers: Tier[], noDataColor: string, value: number | null): string {
  if (value === null || Number.isNaN(value)) return noDataColor;
  for (const tier of tiers) {
    if (value >= tier.min && value < tier.max) return tier.color;
  }
  return noDataColor;
}
