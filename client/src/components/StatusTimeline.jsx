const STEPS = [
  { key: 'searching', label: 'Request sent' },
  { key: 'matched', label: 'Helper matched' },
  { key: 'arriving', label: 'On the way' },
  { key: 'arrived', label: 'Arrived' },
  { key: 'in_progress', label: 'Service in progress' },
  { key: 'completed', label: 'Completed' }
];

export default function StatusTimeline({ status }) {
  const currentIndex = STEPS.findIndex((s) => s.key === status);

  return (
    <div style={{ paddingLeft: 4 }}>
      {STEPS.map((step, i) => {
        const done = currentIndex >= 0 && i <= currentIndex;
        const isLast = i === STEPS.length - 1;
        return (
          <div key={step.key} style={{ display: 'flex', gap: 12 }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: '50%',
                  background: done ? 'var(--safety)' : 'var(--line)',
                  flexShrink: 0
                }}
              />
              {!isLast && (
                <div
                  style={{
                    width: 2,
                    flex: 1,
                    minHeight: 22,
                    background: done && i < currentIndex ? 'var(--safety)' : 'var(--line)'
                  }}
                />
              )}
            </div>
            <p
              style={{
                fontSize: 13.5,
                fontWeight: done ? 600 : 500,
                color: done ? 'var(--ink)' : 'var(--ink-faint)',
                paddingBottom: 20
              }}
            >
              {step.label}
            </p>
          </div>
        );
      })}
    </div>
  );
}
