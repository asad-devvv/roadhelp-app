import { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Star } from 'lucide-react';
import { api } from '../api/client';
import StatusTimeline from '../components/StatusTimeline';
import HelperCard from '../components/HelperCard';
import { formatPrice, STATUS_META } from '../utils/format';

const TERMINAL = ['completed', 'cancelled', 'no_helpers_available'];

export default function Tracking() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [request, setRequest] = useState(null);
  const [error, setError] = useState('');
  const [rating, setRating] = useState(0);
  const [rated, setRated] = useState(false);
  const pollRef = useRef(null);

  useEffect(() => {
    let cancelled = false;

    async function poll() {
      try {
        const { request } = await api.getRequest(id);
        if (cancelled) return;
        setRequest(request);
        if (!TERMINAL.includes(request.status)) {
          pollRef.current = setTimeout(poll, 2200);
        }
      } catch (err) {
        if (!cancelled) setError(err.message);
      }
    }
    poll();

    return () => {
      cancelled = true;
      clearTimeout(pollRef.current);
    };
  }, [id]);

  async function handleCancel() {
    try {
      const { request } = await api.cancelRequest(id);
      setRequest(request);
    } catch (err) {
      setError(err.message);
    }
  }

  async function submitRating(value) {
    setRating(value);
    try {
      await api.rateRequest(id, value);
      setRated(true);
    } catch (err) {
      setError(err.message);
    }
  }

  if (error) {
    return (
      <div className="app-shell">
        <div className="screen" style={{ textAlign: 'center', paddingTop: 60 }}>
          <p style={{ color: 'var(--signal-red)', marginBottom: 16 }}>{error}</p>
          <button className="btn btn-outline" onClick={() => navigate('/')}>Back to home</button>
        </div>
      </div>
    );
  }

  if (!request) {
    return (
      <div className="app-shell">
        <div className="screen" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
          <div className="spinner" style={{ borderTopColor: 'var(--asphalt)', borderColor: 'rgba(28,31,36,0.2)' }} />
        </div>
      </div>
    );
  }

  const meta = STATUS_META[request.status] || { label: request.status, tone: 'gray' };
  const isSearching = request.status === 'searching';
  const isActive = !TERMINAL.includes(request.status);
  const isCompleted = request.status === 'completed';
  const isCancelledLike = request.status === 'cancelled' || request.status === 'no_helpers_available';

  return (
    <div className="app-shell">
      <div className="screen">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
          <button
            type="button"
            onClick={() => navigate('/')}
            aria-label="Back to home"
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4, display: 'flex' }}
          >
            <ArrowLeft size={20} />
          </button>
          <h1 style={{ fontSize: 18 }}>{request.serviceLabel}</h1>
        </div>

        {/* Status banner */}
        <div
          style={{
            background: 'var(--asphalt)',
            borderRadius: 14,
            padding: '20px 18px',
            marginBottom: 18,
            textAlign: 'center'
          }}
        >
          {isSearching && (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
              <div className="spinner" />
              <p style={{ color: '#fff', fontFamily: 'var(--font-display)', fontSize: 16, letterSpacing: '0.03em' }}>
                Finding help nearby
              </p>
            </div>
          )}

          {['matched', 'arriving'].includes(request.status) && (
            <>
              <p style={{ color: 'var(--safety)', fontSize: 12.5, fontWeight: 600, marginBottom: 6 }}>
                {request.status === 'matched' ? 'Helper matched' : 'On the way'}
              </p>
              <p style={{ color: '#fff', fontFamily: 'var(--font-mono)', fontSize: 42, fontWeight: 600, lineHeight: 1 }}>
                {request.etaMinutes}
                <span style={{ fontSize: 16, marginLeft: 6 }}>min</span>
              </p>
              <div style={{ height: 4, background: 'var(--safety)', width: 46, margin: '10px auto 0', borderRadius: 2 }} />
            </>
          )}

          {request.status === 'arrived' && (
            <p style={{ color: '#fff', fontFamily: 'var(--font-display)', fontSize: 18 }}>Your helper has arrived</p>
          )}

          {request.status === 'in_progress' && (
            <p style={{ color: '#fff', fontFamily: 'var(--font-display)', fontSize: 18 }}>Service in progress</p>
          )}

          {isCompleted && (
            <>
              <p style={{ color: 'var(--route-green)', fontSize: 12.5, fontWeight: 600, marginBottom: 6 }}>Completed</p>
              <p style={{ color: '#fff', fontFamily: 'var(--font-mono)', fontSize: 30, fontWeight: 600 }}>
                {formatPrice(request.price)}
              </p>
            </>
          )}

          {isCancelledLike && (
            <p style={{ color: '#fff', fontFamily: 'var(--font-display)', fontSize: 18 }}>
              {request.status === 'cancelled' ? 'Request cancelled' : 'No helpers available right now'}
            </p>
          )}
        </div>

        <HelperCard helper={request.helper} />

        {request.helper && <div style={{ height: 16 }} />}

        <div className="card" style={{ marginBottom: 18 }}>
          <StatusTimeline status={request.status} />
        </div>

        <div className="card" style={{ marginBottom: 18, display: 'flex', justifyContent: 'space-between', fontSize: 13.5 }}>
          <div>
            <p style={{ color: 'var(--ink-soft)', marginBottom: 2 }}>Location</p>
            <p style={{ fontWeight: 500 }}>{request.location}</p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <p style={{ color: 'var(--ink-soft)', marginBottom: 2 }}>Estimate</p>
            <p style={{ fontWeight: 500, fontFamily: 'var(--font-mono)' }}>{formatPrice(request.price)}</p>
          </div>
        </div>

        {isCompleted && (
          <div className="card" style={{ marginBottom: 18, textAlign: 'center' }}>
            <p style={{ fontWeight: 600, marginBottom: 10 }}>Rate {request.helper?.name?.split(' ')[0]}</p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 6 }}>
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => submitRating(n)}
                  aria-label={`Rate ${n} stars`}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 2 }}
                >
                  <Star size={26} color="var(--safety-dark)" fill={n <= (request.rating || rating) ? 'var(--safety)' : 'none'} />
                </button>
              ))}
            </div>
            {rated && <p style={{ fontSize: 12.5, color: 'var(--route-green)', marginTop: 8 }}>Thanks for rating.</p>}
          </div>
        )}

        {isActive && (
          <button className="btn btn-danger-outline btn-block" onClick={handleCancel}>
            Cancel request
          </button>
        )}

        {(isCompleted || isCancelledLike) && (
          <button className="btn btn-dark btn-block" onClick={() => navigate('/')}>
            Back to home
          </button>
        )}
      </div>
    </div>
  );
}
