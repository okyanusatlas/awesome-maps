import { REGIONS } from "../data/regions";

type Props = {
  value: string;
  onChange: (id: string) => void;
};

export function RegionSelector({ value, onChange }: Props) {
  return (
    <label className="control">
      <span className="control__label">Region</span>
      <select
        className="control__select"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {REGIONS.map((r) => (
          <option key={r.id} value={r.id}>
            {r.label}
          </option>
        ))}
      </select>
    </label>
  );
}
