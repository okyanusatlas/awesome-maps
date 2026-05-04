import { MAPS } from "../maps/registry";

type Props = {
  value: string;
  onChange: (id: string) => void;
};

export function MapSelector({ value, onChange }: Props) {
  return (
    <label className="control">
      <span className="control__label">Indicator</span>
      <select
        className="control__select"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {MAPS.map((m) => (
          <option key={m.id} value={m.id}>
            {m.label}
          </option>
        ))}
      </select>
    </label>
  );
}
