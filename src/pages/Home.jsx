import { CITIES } from "../data/cities.js";
import { useSettings } from "../context/SettingsContext.jsx";
import useWeather from "../hooks/useWeather.js";
import CitySelect from "../components/CitySelect.jsx";
import UnitToggle from "../components/UnitToggle.jsx";
import WeatherCard from "../components/WeatherCard.jsx";

export default function Home() {
  const { cityId, setCityId, unit, toggleUnit } = useSettings();
  // Falls back to the first city if a stale id is found in storage.
  const city = CITIES.find((c) => c.id === cityId) ?? CITIES[0];
  const { weather, loading, error, retry } = useWeather(city);

  return (
    <section>
      <h1>Current weather</h1>

      <div className="controls">
        <CitySelect value={city.id} onChange={setCityId} />
        <UnitToggle unit={unit} onToggle={toggleUnit} />
      </div>

      {loading && <p className="status" role="status">Loading weather for {city.name}…</p>}

      {error && !loading && (
        <div className="status status--error" role="alert">
          <p>{error}</p>
          <button type="button" className="btn" onClick={retry}>Try again</button>
        </div>
      )}

      {weather && !loading && !error && <WeatherCard city={city} weather={weather} unit={unit} />}
    </section>
  );
}
