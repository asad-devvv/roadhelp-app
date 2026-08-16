import { Fuel, CircleDot, BatteryCharging, Truck, KeyRound, Wrench } from 'lucide-react';

const ICONS = {
  fuel: Fuel,
  tire: CircleDot,
  battery: BatteryCharging,
  tow: Truck,
  lockout: KeyRound,
  mechanic: Wrench
};

export default function ServiceGrid({ services, selectedId, onSelect }) {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 10
      }}
    >
      {services.map((service) => {
        const Icon = ICONS[service.icon] || Wrench;
        const active = service.id === selectedId;
        return (
          <button
            key={service.id}
            type="button"
            onClick={() => onSelect(service.id)}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              gap: 10,
              textAlign: 'left',
              padding: '14px 14px 12px',
              borderRadius: 12,
              cursor: 'pointer',
              border: active ? '2px solid var(--safety)' : '1px solid var(--line)',
              background: active ? '#fff8ea' : 'var(--card)'
            }}
          >
            <Icon size={22} color={active ? 'var(--safety-dark)' : 'var(--ink)'} strokeWidth={2} />
            <div>
              <p style={{ fontWeight: 600, fontSize: 13.5 }}>{service.label}</p>
              <p style={{ fontSize: 11.5, color: 'var(--ink-faint)', marginTop: 2 }}>
                {service.priceNote}
              </p>
            </div>
          </button>
        );
      })}
    </div>
  );
}
