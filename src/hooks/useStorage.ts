import { useEffect, useRef } from "react";

export function useStorage<T>(
  key: string,
  value: T,
  setValue: (value: T) => void,
  validate?: (value: unknown) => value is T,
) {
  const isInitialMount = useRef(true);

  useEffect(() => {
    try {
      const storedValue = localStorage.getItem(key);

      if (storedValue !== null) {
        const parsedValue = JSON.parse(storedValue);

        if (validate && !validate(parsedValue)) {
          console.warn(
            `Invalid value for ${key} in localStorage:`,
            parsedValue,
          );
          return;
        }

        setValue(parsedValue);
      }
    } catch (error) {
      console.error(`Error retrieving ${key} from localStorage:`, error);
    }
  }, [key]);

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }

    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`Error saving ${key} to localStorage:`, error);
    }
  }, [key, value]);
}
