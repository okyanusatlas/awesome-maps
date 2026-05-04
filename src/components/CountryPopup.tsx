import { useEffect } from "react";
import type { Country } from "../data/countries";
import type { MapDefinition } from "../maps/types";

type Props = {
  country: Country;
  map: MapDefinition;
  onClose: () => void;
};

export function CountryPopup({ country, map, onClose }: Props) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const fields = map.popupFields(country);

  return (
    <div className="popup-card" onClick={(e) => e.stopPropagation()} role="dialog" aria-label={`${country.name} info`}>
      <button className="popup-card__close" onClick={onClose} aria-label="Close">
        ×
      </button>
      <h2 className="popup-card__title">{country.name}</h2>
      <div className="popup-card__iso">{country.iso3}</div>
      <dl className="popup-card__fields">
        {fields.map((f) => (
          <div key={f.label} className="popup-card__row">
            <dt>{f.label}</dt>
            <dd>{f.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
