export const SERVICES = [
  {
    id: 'fuel',
    label: 'Fuel delivery',
    icon: 'fuel',
    description: 'Run out of petrol or diesel? We bring enough to get you to a station.',
    basePrice: 800,
    priceNote: 'Plus cost of fuel',
    etaPadding: 0
  },
  {
    id: 'tire',
    label: 'Tire change',
    icon: 'tire',
    description: 'Flat tire swapped for your spare, roadside.',
    basePrice: 1500,
    priceNote: 'Flat rate',
    etaPadding: 2
  },
  {
    id: 'battery',
    label: 'Battery jump start',
    icon: 'battery',
    description: 'Dead battery jump-started in minutes.',
    basePrice: 1200,
    priceNote: 'Flat rate',
    etaPadding: 0
  },
  {
    id: 'tow',
    label: 'Tow truck',
    icon: 'tow',
    description: 'Vehicle towed to the nearest workshop or address of your choice.',
    basePrice: 2500,
    priceNote: 'Plus per-km rate',
    etaPadding: 5
  },
  {
    id: 'lockout',
    label: 'Lockout help',
    icon: 'lockout',
    description: 'Locked your keys inside? We get you back in safely.',
    basePrice: 1000,
    priceNote: 'Flat rate',
    etaPadding: 0
  },
  {
    id: 'mechanic',
    label: 'On-site mechanic',
    icon: 'mechanic',
    description: 'General breakdown or won\u2019t-start issue diagnosed on the spot.',
    basePrice: 2000,
    priceNote: 'Diagnostic fee, quoted after inspection',
    etaPadding: 4
  }
];

export function getServiceById(id) {
  return SERVICES.find((s) => s.id === id);
}
