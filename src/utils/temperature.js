export const UNITS = { CELSIUS: "C", FAHRENHEIT: "F" };

export function convertTemperature(celsius, unit) {
  if (celsius == null) return null;
  const value = unit === UNITS.FAHRENHEIT ? (celsius * 9) / 5 + 32 : celsius;
  return Math.round(value);
}
