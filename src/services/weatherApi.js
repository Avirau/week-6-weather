// Thin wrapper around the Open-Meteo REST API (no API key required).
const BASE_URL = "https://api.open-meteo.com/v1/forecast";

/**
 * Fetch current weather for a coordinate pair.
 * Temperature is always requested in Celsius; the UI converts it on demand,
 * so switching units never triggers a new network request.
 *
 * @param {{lat:number, lon:number}} city
 * @param {AbortSignal} [signal] - lets callers cancel stale requests
 */
export async function fetchCurrentWeather({ lat, lon }, signal) {
  const params = new URLSearchParams({
    latitude: lat,
    longitude: lon,
    current: "temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,is_day",
    timezone: "auto",
  });

  const response = await fetch(`${BASE_URL}?${params}`, { signal });
  if (!response.ok) {
    throw new Error(`Weather service responded with status ${response.status}`);
  }

  const data = await response.json();
  const c = data.current;
  if (!c) throw new Error("Weather service returned no current data.");

  return {
    temperatureC: c.temperature_2m,
    feelsLikeC: c.apparent_temperature,
    humidity: c.relative_humidity_2m,
    windSpeed: c.wind_speed_10m,
    weatherCode: c.weather_code,
    isDay: c.is_day === 1,
    observedAt: c.time,
    timezone: data.timezone,
  };
}
