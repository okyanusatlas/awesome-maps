import type { Country } from "../data/countries";
import type { MapDefinition } from "../maps/types";

type Props = {
  label: string;
  country: Country | undefined;
  map: MapDefinition;
  x: number;
  y: number;
};

export function CountryHoverLabel({ label, country, map, x, y }: Props) {
  const value = country ? map.getValue(country) : null;
  const valueText =
    value !== null
      ? map.formatValue(value)
      : country
        ? "no data"
        : "no country data";

  return (
    <div
      className="hover-label"
      style={{ left: x + 14, top: y + 14 }}
      role="presentation"
    >
      <div className="hover-label__name">{label}</div>
      <div className="hover-label__value">{valueText}</div>
    </div>
  );
}
