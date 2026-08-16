import { useNavigate } from 'react-router-dom';
import { Mail, Phone, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import BottomNav from '../components/BottomNav';

export default function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <div className="app-shell">
      <div className="screen">
        <h1 style={{ fontSize: 21, marginBottom: 18 }}>Profile</h1>

        <div className="card" style={{ marginBottom: 18 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 16 }}>
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: '50%',
                background: 'var(--asphalt)',
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 18,
                fontWeight: 600
              }}
            >
              {user?.name?.[0]?.toUpperCase()}
            </div>
            <div>
              <p style={{ fontWeight: 600, fontSize: 16 }}>{user?.name}</p>
              <p style={{ fontSize: 12.5, color: 'var(--ink-soft)' }}>RoadHelp member</p>
            </div>
          </div>

          <div style={{ borderTop: '1px solid var(--line)', paddingTop: 14, display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 14 }}>
              <Mail size={16} color="var(--ink-faint)" />
              {user?.email}
            </div>
            {user?.phone && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 14 }}>
                <Phone size={16} color="var(--ink-faint)" />
                {user.phone}
              </div>
            )}
          </div>
        </div>

        <button className="btn btn-outline btn-block" onClick={handleLogout} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
          <LogOut size={16} /> Log out
        </button>
      </div>
      <BottomNav />
    </div>
  );
}
