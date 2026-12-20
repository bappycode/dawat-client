import { useEffect, useState } from "react";

// Returns `value`, but only after it stopped changing for `delay` milliseconds.
// Used for search boxes: we wait until the person pauses typing before asking the API.
export const useDebouncedValue = <T>(value: T, delay: number) => {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer); // typing again cancels the wait and starts a new one
  }, [value, delay]);

  return debounced;
};
