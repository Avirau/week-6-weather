import { useState, useEffect } from "react";

/**
 * useState that is mirrored to window.localStorage.
 * - Lazy initialiser reads storage once on first render.
 * - The effect only writes when the value changes (no render loop).
 */
export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key);
      return stored !== null ? JSON.parse(stored) : initialValue;
    } catch {
      return initialValue; // storage blocked or corrupted JSON
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* ignore quota / privacy-mode errors */
    }
  }, [key, value]);

  return [value, setValue];
}
