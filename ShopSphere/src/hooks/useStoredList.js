import { useEffect, useState } from 'react';

const isValid = (item) => item && Number.isFinite(item.id) && Number.isFinite(item.price) && typeof item.title === 'string';

// useState that is restored from, and saved to, localStorage.
export default function useStoredList(key) {
  const [list, setList] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(key));
      return Array.isArray(saved) ? saved.filter(isValid) : [];
    } catch {
      return [];
    }
  });
  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(list)); } catch { /* storage blocked or full */ }
  }, [key, list]);
  return [list, setList];
}
