import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { demoItems, InventoryItem } from '@/data/items';

const STORAGE_KEY = '@wastechef/inventory-v1';
type InventoryContextValue = { items: InventoryItem[]; ready: boolean; error: string | null; saveItem: (item: InventoryItem) => Promise<void>; deleteItem: (id: string) => Promise<void> };
const InventoryContext = createContext<InventoryContextValue | null>(null);

export function InventoryProvider({ children }: React.PropsWithChildren) {
  const [items, setItems] = useState<InventoryItem[]>(demoItems);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    let active = true;
    AsyncStorage.getItem(STORAGE_KEY)
      .then(saved => { if (active && saved) setItems(JSON.parse(saved) as InventoryItem[]); })
      .catch(() => active && setError('Shranjene zaloge ni bilo mogoče prebrati.'))
      .finally(() => active && setReady(true));
    return () => { active = false; };
  }, []);
  const persist = useCallback(async (next: InventoryItem[]) => {
    try { await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next)); setItems(next); setError(null); }
    catch { setError('Podatkov ni bilo mogoče shraniti. Poskusi znova.'); throw new Error('Shranjevanje zaloge ni uspelo.'); }
  }, []);
  const saveItem = useCallback(async (item: InventoryItem) => {
    const next = items.some(existing => existing.id === item.id) ? items.map(existing => existing.id === item.id ? item : existing) : [item, ...items];
    await persist(next);
  }, [items, persist]);
  const deleteItem = useCallback(async (id: string) => { await persist(items.filter(item => item.id !== id)); }, [items, persist]);
  const value = useMemo(() => ({ items, ready, error, saveItem, deleteItem }), [items, ready, error, saveItem, deleteItem]);
  return <InventoryContext.Provider value={value}>{children}</InventoryContext.Provider>;
}
export function useInventory() {
  const context = useContext(InventoryContext);
  if (!context) throw new Error('useInventory mora biti uporabljen znotraj InventoryProvider.');
  return context;
}
