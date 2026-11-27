import { CITIES } from "../data/cities.js";

// Controlled <select>: value comes from props, changes are reported upward.
export default function CitySelect({ value, onChange }) {
  return (
    <div className="field">
      <label htmlFor="city-select">Choose a city</label>
      <select id="city-select" value={value} onChange={(e) => onChange(e.target.value)}>
        {CITIES.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}, {c.country}
          </option>
        ))}
      </select>
    </div>
  );
}
