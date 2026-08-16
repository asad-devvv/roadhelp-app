import { findHelpersForService } from './data/helpers.js';
import { randomDistanceKm, estimateEtaMinutes, quotePrice } from './utils/pricing.js';
import { getServiceById } from './data/services.js';

// Pushes a status update onto the request's timeline and bumps updatedAt.
function pushStatus(request, status, extra = {}) {
  request.status = status;
  request.updatedAt = Date.now();
  request.timeline.push({ status, at: Date.now(), ...extra });
}

// Drives a request through: searching -> matched -> arriving -> arrived -> in_progress -> completed
// Uses short, demo-friendly delays so the flow is visible without a long wait.
export function startMatching(request) {
  const service = getServiceById(request.serviceId);
  const candidates = findHelpersForService(request.serviceId);

  pushStatus(request, 'searching');

  setTimeout(() => {
    if (request.status === 'cancelled') return;

    if (candidates.length === 0) {
      pushStatus(request, 'no_helpers_available');
      return;
    }

    const helper = candidates[Math.floor(Math.random() * candidates.length)];
    const distanceKm = randomDistanceKm();
    const etaMinutes = estimateEtaMinutes(distanceKm, service.etaPadding);

    request.helper = helper;
    request.distanceKm = distanceKm;
    request.etaMinutes = etaMinutes;
    request.etaAt = Date.now() + etaMinutes * 60 * 1000;
    request.price = quotePrice(service.id, distanceKm);

    pushStatus(request, 'matched', { helperId: helper.id });

    // Move to "arriving" shortly after match
    setTimeout(() => {
      if (request.status === 'cancelled') return;
      pushStatus(request, 'arriving');

      // Helper arrives after the (demo-compressed) ETA
      const arrivalDelayMs = Math.min(etaMinutes * 1200, 25000); // cap for demo purposes
      setTimeout(() => {
        if (request.status === 'cancelled') return;
        request.etaMinutes = 0;
        pushStatus(request, 'arrived');

        // Service performed
        setTimeout(() => {
          if (request.status === 'cancelled') return;
          pushStatus(request, 'in_progress');

          setTimeout(() => {
            if (request.status === 'cancelled') return;
            pushStatus(request, 'completed');
          }, 6000);
        }, 4000);
      }, arrivalDelayMs);
    }, 2500);
  }, 3000);
}
