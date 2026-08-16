import { Router } from 'express';
import { SERVICES } from '../data/services.js';

const router = Router();

router.get('/', (req, res) => {
  res.json({ services: SERVICES });
});

export default router;
