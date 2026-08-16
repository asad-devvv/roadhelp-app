import { Router } from 'express';
import { nanoid } from 'nanoid';
import { db, getRequestsForUser } from '../store.js';
import { requireAuth } from '../middleware/auth.js';
import { getServiceById } from '../data/services.js';
import { quotePrice } from '../utils/pricing.js';
import { startMatching } from '../matching.js';

const router = Router();
router.use(requireAuth);

function serializeRequest(request) {
  return {
    id: request.id,
    serviceId: request.serviceId,
    serviceLabel: request.serviceLabel,
    status: request.status,
    notes: request.notes,
    location: request.location,
    price: request.price,
    distanceKm: request.distanceKm ?? null,
    etaMinutes: request.etaMinutes ?? null,
    helper: request.helper || null,
    rating: request.rating ?? null,
    timeline: request.timeline,
    createdAt: request.createdAt,
    updatedAt: request.updatedAt
  };
}

// Create a new help request
router.post('/', (req, res) => {
  const { serviceId, location, notes } = req.body || {};
  const service = getServiceById(serviceId);

  if (!service) {
    return res.status(400).json({ error: 'Pick a valid service.' });
  }
  if (!location) {
    return res.status(400).json({ error: 'Share your location so help can find you.' });
  }

  const request = {
    id: nanoid(10),
    userId: req.userId,
    serviceId: service.id,
    serviceLabel: service.label,
    location,
    notes: notes || '',
    status: 'searching',
    price: quotePrice(service.id, 3), // initial estimate; refined once matched
    helper: null,
    distanceKm: null,
    etaMinutes: null,
    rating: null,
    timeline: [],
    createdAt: Date.now(),
    updatedAt: Date.now()
  };

  db.requests.set(request.id, request);
  startMatching(request);

  res.status(201).json({ request: serializeRequest(request) });
});

// List the signed-in user's requests (most recent first)
router.get('/', (req, res) => {
  const requests = getRequestsForUser(req.userId).map(serializeRequest);
  res.json({ requests });
});

// Get a single request's current status
router.get('/:id', (req, res) => {
  const request = db.requests.get(req.params.id);
  if (!request || request.userId !== req.userId) {
    return res.status(404).json({ error: 'Request not found.' });
  }
  res.json({ request: serializeRequest(request) });
});

// Cancel a request that hasn't completed yet
router.patch('/:id/cancel', (req, res) => {
  const request = db.requests.get(req.params.id);
  if (!request || request.userId !== req.userId) {
    return res.status(404).json({ error: 'Request not found.' });
  }
  if (['completed', 'cancelled'].includes(request.status)) {
    return res.status(400).json({ error: 'This request can no longer be cancelled.' });
  }
  request.status = 'cancelled';
  request.updatedAt = Date.now();
  request.timeline.push({ status: 'cancelled', at: Date.now() });
  res.json({ request: serializeRequest(request) });
});

// Rate a completed request's helper
router.patch('/:id/rate', (req, res) => {
  const { rating } = req.body || {};
  const request = db.requests.get(req.params.id);
  if (!request || request.userId !== req.userId) {
    return res.status(404).json({ error: 'Request not found.' });
  }
  if (request.status !== 'completed') {
    return res.status(400).json({ error: 'You can rate a request once it\u2019s completed.' });
  }
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    return res.status(400).json({ error: 'Rating must be a whole number from 1 to 5.' });
  }
  request.rating = rating;
  request.updatedAt = Date.now();
  res.json({ request: serializeRequest(request) });
});

export default router;
