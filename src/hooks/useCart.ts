import { useEffect, useState } from 'react';

const STORAGE_KEY = 'meal-plan-cart-v1';

function loadCart(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

export function useCart() {
  const [selectedIds, setSelectedIds] = useState<string[]>(loadCart);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(selectedIds));
  }, [selectedIds]);

  function toggle(id: string) {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  }

  function clear() {
    setSelectedIds([]);
  }

  return { selectedIds, toggle, clear };
}
