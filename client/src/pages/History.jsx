import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PackageOpen } from 'lucide-react';
import { api } from '../api/client';
import BottomNav from '../components/BottomNav';
import { formatPrice, formatDate, STATUS_META } from '../utils/format';

export default function History() {
  const navigate = useNavigate();
  const [requests, setRequests] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .listRequests()
      .then((data) => setRequests(data.requests))
      .catch((err) => setError(err.message));
  }, []);

  return (
    <div className="app-shell">
      <div className="screen">
        <h1 style={{ fontSize: 21, marginBottom: 18 }}>Activity</h1>

        {error && <p className="error-text">{error}</p>}

        {requests && requests.length === 0 && (
          <div style={{ textAlign: 'center', paddingTop: 60 }}>
            <PackageOpen size={32} color="var(--ink-faint)" style={{ marginBottom: 10 }} />
            <p style={{ fontWeight: 600, marginBottom: 4 }}>No requests yet</p>
            <p style={{ fontSize: 13.5, color: 'var(--ink-soft)' }}>Your roadside help history will show up here.</p>
          </div>
        )}

        {requests && requests.length > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {requests.map((r) => {
              const meta = STATUS_META[r.status] || { label: r.status, tone: 'gray' };
              return (
                <button
                  key={r.id}
                  className="card"
                  onClick={() => navigate(`/tracking/${r.id}`)}
                  style={{ textAlign: 'left', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
                >
                  <div>
                    <p style={{ fontWeight: 600, fontSize: 14.5, marginBottom: 4 }}>{r.serviceLabel}</p>
                    <p style={{ fontSize: 12.5, color: 'var(--ink-soft)' }}>{formatDate(r.createdAt)}</p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <p style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, fontSize: 14, marginBottom: 4 }}>
                      {formatPrice(r.price)}
                    </p>
                    <span className={`badge badge-${meta.tone}`}>{meta.label}</span>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
      <BottomNav />
    </div>
  );
}
