import { useEffect, useState } from 'react';

function readStoredValue(key, initialValue, isValid) {
  try {
    const storedValue = window.localStorage.getItem(key);

    if (storedValue === null) {
      return { value: initialValue, error: false };
    }

    const parsedValue = JSON.parse(storedValue);

    if (isValid && !isValid(parsedValue)) {
      return { value: initialValue, error: true };
    }

    return { value: parsedValue, error: false };
  } catch {
    return { value: initialValue, error: true };
  }
}

function useLocalStorage(key, initialValue, isValid) {
  const [initialRead] = useState(() => readStoredValue(key, initialValue, isValid));
  const [value, setValue] = useState(initialRead.value);

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage can be full or blocked; the app keeps working in memory.
    }
  }, [key, value]);

  return [value, setValue, initialRead.error];
}

export default useLocalStorage;