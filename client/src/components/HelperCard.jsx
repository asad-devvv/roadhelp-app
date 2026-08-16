import { Truck, Phone, MessageCircle, Star } from 'lucide-react';

export default function HelperCard({ helper }) {
  if (!helper) return null;

  return (
    <div className="card">
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: '50%',
            background: 'var(--paper)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0
          }}
        >
          <Truck size={20} color="var(--ink-soft)" />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <p style={{ fontWeight: 600, fontSize: 15 }}>{helper.name}</p>
          <p style={{ fontSize: 12.5, color: 'var(--ink-soft)' }}>
            {helper.vehicle} &middot; {helper.plate}
          </p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 3, fontSize: 13, fontFamily: 'var(--font-mono)' }}>
          <Star size={13} color="var(--safety-dark)" fill="var(--safety)" />
          {helper.rating}
        </div>
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <a href={`tel:${helper.phone}`} className="btn btn-outline" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, textDecoration: 'none', fontSize: 13.5 }}>
          <Phone size={15} /> Call
        </a>
        <a href={`sms:${helper.phone}`} className="btn btn-outline" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, textDecoration: 'none', fontSize: 13.5 }}>
          <MessageCircle size={15} /> Message
        </a>
      </div>
    </div>
  );
}
