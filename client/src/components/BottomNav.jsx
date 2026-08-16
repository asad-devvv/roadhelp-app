import { NavLink } from 'react-router-dom';
import { Home, History, UserRound } from 'lucide-react';

const TABS = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/history', label: 'Activity', icon: History, end: false },
  { to: '/profile', label: 'Profile', icon: UserRound, end: false }
];

export default function BottomNav() {
  return (
    <nav
      style={{
        position: 'sticky',
        bottom: 0,
        left: 0,
        right: 0,
        background: 'var(--card)',
        borderTop: '1px solid var(--line)',
        display: 'flex',
        padding: '10px 8px calc(10px + env(safe-area-inset-bottom))'
      }}
    >
      {TABS.map(({ to, label, icon: Icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          style={({ isActive }) => ({
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 4,
            padding: '4px 0',
            textDecoration: 'none',
            color: isActive ? 'var(--safety-dark)' : 'var(--ink-faint)'
          })}
        >
          <Icon size={22} strokeWidth={2} />
          <span style={{ fontSize: 11, fontWeight: 600 }}>{label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
