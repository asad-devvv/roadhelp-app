export const HELPERS = [
  {
    id: 'h1',
    name: 'Bilal Ahmed',
    rating: 4.9,
    vehicle: 'Roadside van',
    plate: 'LEA-4471',
    skills: ['fuel', 'battery', 'tire', 'lockout', 'mechanic', 'tow'],
    phone: '+92 300 1234567'
  },
  {
    id: 'h2',
    name: 'Sana Tariq',
    rating: 4.8,
    vehicle: 'Pickup truck',
    plate: 'RWP-2290',
    skills: ['tire', 'battery', 'lockout', 'mechanic'],
    phone: '+92 301 9876543'
  },
  {
    id: 'h3',
    name: 'Usman Raza',
    rating: 4.95,
    vehicle: 'Flatbed tow truck',
    plate: 'ISB-8814',
    skills: ['tow', 'battery', 'tire'],
    phone: '+92 333 4567890'
  },
  {
    id: 'h4',
    name: 'Ayesha Khan',
    rating: 4.7,
    vehicle: 'Service van',
    plate: 'LEA-1029',
    skills: ['fuel', 'lockout', 'mechanic', 'battery'],
    phone: '+92 321 1122334'
  }
];

export function findHelpersForService(serviceId) {
  return HELPERS.filter((h) => h.skills.includes(serviceId));
}
