import { useEffect, useState } from 'react';

/**
 * State'i LocalStorage ile senkron tutan hook.
 * Sayfa yenilense de veriler kaybolmaz.
 */
export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* depolama kullanılamıyorsa sessizce devam et */
    }
  }, [key, value]);

  return [value, setValue];
}
