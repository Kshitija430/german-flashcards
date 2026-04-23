import { useState, useEffect, useCallback } from 'react';

export function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    if (typeof window === 'undefined') return initial;
    try {
      const raw = window.localStorage.getItem(key);
      if (raw === null) return typeof initial === 'function' ? initial() : initial;
      return JSON.parse(raw);
    } catch (e) {
      return typeof initial === 'function' ? initial() : initial;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      // ignore quota errors
    }
  }, [key, value]);

  const remove = useCallback(() => {
    try { window.localStorage.removeItem(key); } catch (e) {}
  }, [key]);

  return [value, setValue, remove];
}
