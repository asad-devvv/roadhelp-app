import { getServiceById } from '../data/services.js';

// Mocks a distance to the driver's location since there's no real GPS input.
export function randomDistanceKm() {
  return Math.round((Math.random() * 6 + 1) * 10) / 10; // 1.0km - 7.0km
}

export function estimateEtaMinutes(distanceKm, etaPadding = 0) {
  const drivingMinutes = Math.round(distanceKm * 2.4); // ~25km/h avg incl. stops
  return Math.max(3, drivingMinutes + etaPadding);
}

export function quotePrice(serviceId, distanceKm) {
  const service = getServiceById(serviceId);
  if (!service) return null;
  let total = service.basePrice;
  if (serviceId === 'tow') {
    total += Math.round(distanceKm * 120); // per-km surcharge, in cents-equivalent units
  }
  return total;
}

export function formatPKR(amountInRupees) {
  return `Rs ${amountInRupees.toLocaleString('en-PK')}`;
}
