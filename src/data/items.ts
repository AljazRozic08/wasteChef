export type InventoryItem = { id: string; name: string; category: string; quantity: number; unit: string; expiry: string; icon: string; location: string; note: string };
export const categories = ['Zelenjava', 'Zelišča', 'Mlečni izdelki', 'Suha živila', 'Meso', 'Pijače'];
export const demoItems: InventoryItem[] = [
  { id: '1', name: 'Rdeči paradižnik', category: 'Zelenjava', quantity: 8.5, unit: 'kg', expiry: '2026-12-24', icon: '🍅', location: 'Hladilnik A', note: 'Lokalna kmetija Novak' },
  { id: '2', name: 'Sveža bazilika', category: 'Zelišča', quantity: 0.6, unit: 'kg', expiry: '2026-12-22', icon: '🌿', location: 'Hladilnik B', note: 'Za pesto in juho' },
  { id: '3', name: 'Mleko', category: 'Mlečni izdelki', quantity: 12, unit: 'l', expiry: '2026-12-26', icon: '🥛', location: 'Hladilnik A', note: 'Polnomastno, 3,5 %' },
  { id: '4', name: 'Mocarela', category: 'Mlečni izdelki', quantity: 4, unit: 'kg', expiry: '2026-12-23', icon: '🧀', location: 'Hladilnik A', note: 'Za pice in solate' },
  { id: '5', name: 'Rdeča paprika', category: 'Zelenjava', quantity: 6, unit: 'kg', expiry: '2026-12-27', icon: '🫑', location: 'Hladilnik B', note: 'Mešana barvna paprika' },
  { id: '6', name: 'Pšenična moka', category: 'Suha živila', quantity: 25, unit: 'kg', expiry: '2027-03-15', icon: '🌾', location: 'Shramba', note: 'Tip 00 za testo' },
  { id: '7', name: 'Piščančje prsi', category: 'Meso', quantity: 3.2, unit: 'kg', expiry: '2026-12-22', icon: '🍗', location: 'Hladilnik C', note: 'Sveže, lokalni dobavitelj' },
  { id: '8', name: 'Rukola', category: 'Zelenjava', quantity: 1.4, unit: 'kg', expiry: '2026-12-23', icon: '🥬', location: 'Hladilnik B', note: 'Oprana in pripravljena' },
  { id: '9', name: 'Limonin sok', category: 'Pijače', quantity: 3, unit: 'l', expiry: '2027-01-10', icon: '🍋', location: 'Shramba', note: 'Sveže iztisnjen' },
  { id: '10', name: 'Jajca proste reje', category: 'Mlečni izdelki', quantity: 30, unit: 'kos', expiry: '2026-12-29', icon: '🥚', location: 'Hladilnik A', note: 'Velikost M' },
];
export function daysUntil(date: string) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.ceil((new Date(date + 'T00:00:00').getTime() - today.getTime()) / 86_400_000);
}
