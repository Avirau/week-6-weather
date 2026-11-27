import { useState, useEffect } from "react";
import { fetchCurrentWeather } from "../services/weatherApi.js";

/**
 * Loads weather whenever `city` changes (including on first mount).
 * The dependency is the city's id (a string), so the effect cannot loop.
 * An AbortController cancels the previous request if the user switches
 * cities quickly, preventing out-of-order responses.
 */
export default function useWeather(city) {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    fetchCurrentWeather(city, controller.signal)
      .then((data) => setWeather(data))
      .catch((err) => {
        if (err.name === "AbortError") return;
        setWeather(null);
        setError(err.message || "Could not load weather data.");
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [city.id, reloadKey]);

  const retry = () => setReloadKey((k) => k + 1);

  return { weather, loading, error, retry };
}
