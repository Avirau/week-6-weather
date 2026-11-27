import { createContext, useContext, useEffect, useMemo } from "react";
import useLocalStorage from "../hooks/useLocalStorage.js";
import { UNITS } from "../utils/temperature.js";
import { DEFAULT_CITY_ID } from "../data/cities.js";

const SettingsContext = createContext(null);

export function SettingsProvider({ children }) {
  const [unit, setUnit] = useLocalStorage("weather:unit", UNITS.CELSIUS);
  const [theme, setTheme] = useLocalStorage("weather:theme", "dark");
  const [cityId, setCityId] = useLocalStorage("weather:city", DEFAULT_CITY_ID);

  // Apply the theme to <html> so CSS variables switch globally.
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const value = useMemo(
    () => ({
      unit,
      theme,
      cityId,
      setCityId,
      toggleUnit: () => setUnit((u) => (u === UNITS.CELSIUS ? UNITS.FAHRENHEIT : UNITS.CELSIUS)),
      toggleTheme: () => setTheme((t) => (t === "dark" ? "light" : "dark")),
    }),
    [unit, theme, cityId, setCityId, setUnit, setTheme]
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error("useSettings must be used inside <SettingsProvider>");
  return ctx;
}
