import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Navigation } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { api } from '../api/client';
import ServiceGrid from '../components/ServiceGrid';
import BottomNav from '../components/BottomNav';

const MOCK_LOCATION = 'M2 Motorway, near Kallar Kahar';

export default function Home() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [services, setServices] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [location, setLocation] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    api.getServices().then((data) => setServices(data.services)).catch(() => {});
  }, []);

  function useCurrentLocation() {
    setLocation(MOCK_LOCATION);
  }

  async function handleRequest() {
    setError('');
    if (!selectedId) {
      setError('Pick a service first.');
      return;
    }
    if (!location.trim()) {
      setError('Share your location so help can find you.');
      return;
    }
    setSubmitting(true);
    try {
      const { request } = await api.createRequest({ serviceId: selectedId, location, notes });
      navigate(`/tracking/${request.id}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  const firstName = user?.name?.split(' ')[0];

  return (
    <div className="app-shell">
      <div className="screen">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 18 }}>
          <div>
            <p style={{ fontSize: 13, color: 'var(--ink-soft)' }}>Hi {firstName},</p>
            <h1 style={{ fontSize: 21 }}>Stuck on the road?</h1>
          </div>
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: '50%',
              background: 'var(--asphalt)',
              color: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 13,
              fontWeight: 600,
              flexShrink: 0
            }}
          >
            {firstName?.[0]?.toUpperCase() || '?'}
          </div>
        </div>

        <div className="field">
          <label htmlFor="location">Your location</label>
          <div style={{ position: 'relative' }}>
            <MapPin size={16} color="var(--ink-faint)" style={{ position: 'absolute', left: 14, top: 15 }} />
            <input
              id="location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Road, landmark, or address"
              style={{ paddingLeft: 38 }}
            />
          </div>
          <button
            type="button"
            onClick={useCurrentLocation}
            style={{ background: 'none', border: 'none', color: 'var(--safety-dark)', fontSize: 12.5, fontWeight: 600, padding: '6px 0 0', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 4 }}
          >
            <Navigation size={13} /> Use current location
          </button>
        </div>

        <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink-soft)', margin: '18px 0 10px' }}>
          What do you need?
        </p>
        <ServiceGrid services={services} selectedId={selectedId} onSelect={setSelectedId} />

        <div className="field" style={{ marginTop: 18 }}>
          <label htmlFor="notes">Notes for your helper (optional)</label>
          <textarea
            id="notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Car make, color, or anything else useful"
          />
        </div>

        {error && <p className="error-text">{error}</p>}
      </div>

      <div style={{ position: 'sticky', bottom: 64, padding: '0 20px 12px', background: 'linear-gradient(to top, var(--paper) 60%, transparent)' }}>
        <button className="btn btn-primary btn-block" onClick={handleRequest} disabled={submitting}>
          {submitting ? 'Sending request\u2026' : 'Request help'}
        </button>
      </div>

      <BottomNav />
    </div>
  );
}
