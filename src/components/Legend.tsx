import type { MapDefinition } from "../maps/types";

type Props = {
  map: MapDefinition;
};

export function Legend({ map }: Props) {
  return (
    <div className="legend">
      <div className="legend__title">{map.label}</div>
      <div className="legend__unit">{map.unit}</div>
      <ul className="legend__list">
        {map.tiers.map((tier) => (
          <li key={tier.label} className="legend__item">
            <span
              className="legend__swatch"
              style={{ background: tier.color }}
              aria-hidden="true"
            />
            <span className="legend__label">{tier.label}</span>
          </li>
        ))}
        <li className="legend__item legend__item--muted">
          <span
            className="legend__swatch"
            style={{ background: map.noDataColor }}
            aria-hidden="true"
          />
          <span className="legend__label">No data</span>
        </li>
      </ul>
    </div>
  );
}
