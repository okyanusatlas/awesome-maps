import type { Country } from "../data/countries";
import type { MapDefinition } from "../maps/types";

type Props = {
  country: Country;
  map: MapDefinition;
  x: number;
  y: number;
};

export function CountryHoverLabel({ country, map, x, y }: Props) {
  const value = map.getValue(country);
  const valueText = value !== null ? map.formatValue(value) : "no data";

  return (
    <div
      className="hover-label"
      style={{ left: x + 14, top: y + 14 }}
      role="presentation"
    >
      <div className="hover-label__name">{country.name}</div>
      <div className="hover-label__value">{valueText}</div>
    </div>
  );
}
