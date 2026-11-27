import { UNITS } from "../utils/temperature.js";

export default function UnitToggle({ unit, onToggle }) {
  return (
    <div className="field">
      <span id="unit-label">Temperature unit</span>
      <div className="segmented" role="group" aria-labelledby="unit-label">
        <button
          type="button"
          className={unit === UNITS.CELSIUS ? "is-on" : ""}
          aria-pressed={unit === UNITS.CELSIUS}
          onClick={() => unit !== UNITS.CELSIUS && onToggle()}
        >
          °C
        </button>
        <button
          type="button"
          className={unit === UNITS.FAHRENHEIT ? "is-on" : ""}
          aria-pressed={unit === UNITS.FAHRENHEIT}
          onClick={() => unit !== UNITS.FAHRENHEIT && onToggle()}
        >
          °F
        </button>
      </div>
    </div>
  );
}
