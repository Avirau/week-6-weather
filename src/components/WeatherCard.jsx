import { describeWeather } from "../utils/weatherCodes.js";
import { convertTemperature } from "../utils/temperature.js";

export default function WeatherCard({ city, weather, unit }) {
  const { label, icon } = describeWeather(weather.weatherCode, weather.isDay);
  const temp = convertTemperature(weather.temperatureC, unit);
  const feels = convertTemperature(weather.feelsLikeC, unit);

  return (
    <article className="weather" aria-live="polite">
      <div className="weather__main">
        <p className="weather__place">
          {city.name}, {city.country}
        </p>
        <p className="weather__temp">
          {temp}
          <span>°{unit}</span>
        </p>
        <p className="weather__cond">
          <span aria-hidden="true">{icon}</span> {label}
        </p>
      </div>

      <dl className="weather__stats">
        <div>
          <dt>Humidity</dt>
          <dd>{weather.humidity}%</dd>
        </div>
        <div>
          <dt>Feels like</dt>
          <dd>
            {feels}°{unit}
          </dd>
        </div>
        <div>
          <dt>Wind</dt>
          <dd>{weather.windSpeed} km/h</dd>
        </div>
      </dl>

      <p className="weather__time">Local observation time: {weather.observedAt.replace("T", " ")}</p>
    </article>
  );
}
