// Valori orientative de CO2 evitat (kg) per obiect reutilizat.
export const CATEGORIES = {
  Cărți: { co2: 2.5, icon: '📚' },
  Electronice: { co2: 30, icon: '📱' },
  Haine: { co2: 10, icon: '👕' },
  Rechizite: { co2: 1, icon: '✏️' },
  Casă: { co2: 5, icon: '🏠' },
};

export const TYPES = {
  swap: { label: 'Schimb', factor: 1, icon: '🔄' },
  gift: { label: 'Donație', factor: 1, icon: '🎁' },
  loan: { label: 'Împrumut', factor: 0.5, icon: '🤝' },
};

export const co2Of = (item) =>
  +(CATEGORIES[item.category].co2 * TYPES[item.type].factor).toFixed(1);

const LEVELS = [
  { min: 0, name: 'Semință' },
  { min: 5, name: 'Mugur' },
  { min: 20, name: 'Copac tânăr' },
  { min: 50, name: 'Pădure' },
];

export function getLevel(kg) {
  let i = 0;
  LEVELS.forEach((l, idx) => { if (kg >= l.min) i = idx; });
  const current = LEVELS[i];
  const next = LEVELS[i + 1];
  const progress = next ? (kg - current.min) / (next.min - current.min) : 1;
  return { current, next, progress };
}

// Echivalențe aproximative: ~0,12 kg CO2/km cu mașina, ~21 kg CO2/an absorbit de un copac.
export const toKm = (kg) => Math.round(kg / 0.12);
export const toTreeMonths = (kg) => +((kg / 21) * 12).toFixed(1);

export const SEED = [
  { id: '1', title: 'Roman „Ion” – Liviu Rebreanu', category: 'Cărți', type: 'swap', owner: 'Ana', city: 'Cahul', note: 'Stare bună, fără însemnări. Aș schimba pe altă carte din programa de BAC.' },
  { id: '2', title: 'Telefon Samsung A51', category: 'Electronice', type: 'gift', owner: 'Victor', city: 'Cahul', note: 'Funcționează, are husă și încărcător.' },
  { id: '3', title: 'Geacă de iarnă, mărimea M', category: 'Haine', type: 'swap', owner: 'Maria', city: 'Giurgiulești', note: 'Purtată două sezoane, fermoarul e nou.' },
  { id: '4', title: 'Set de pensule și acuarele', category: 'Rechizite', type: 'loan', owner: 'Ion', city: 'Cahul', note: 'Împrumut pe maximum două săptămâni.' },
  { id: '5', title: 'Oală sub presiune 6 L', category: 'Casă', type: 'loan', owner: 'Elena', city: 'Cahul', note: 'Garnitura este schimbată recent.' },
  { id: '6', title: 'Ghiozdan școlar', category: 'Rechizite', type: 'gift', owner: 'Tu', city: 'Cahul', note: 'Ghiozdan pentru clasele V–IX.' },
];
