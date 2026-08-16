import express from 'express';
import cors from 'cors';
import authRoutes from './src/routes/auth.js';
import serviceRoutes from './src/routes/services.js';
import requestRoutes from './src/routes/requests.js';

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ ok: true, service: 'roadside-help-api' });
});

app.use('/api/auth', authRoutes);
app.use('/api/services', serviceRoutes);
app.use('/api/requests', requestRoutes);

// Fallback for unknown API routes
app.use('/api', (req, res) => {
  res.status(404).json({ error: 'Not found.' });
});

app.listen(PORT, () => {
  console.log(`Roadside help API running on http://localhost:${PORT}`);
});
