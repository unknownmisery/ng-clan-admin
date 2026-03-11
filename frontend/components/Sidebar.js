import { useRouter } from 'next/router';
import Link from 'next/link';

const navItems = [
  { href: '/admin/dashboard', label: 'Dashboard', icon: '⚡' },
  { href: '/admin/announcements', label: 'Announcements', icon: '📢' },
  { href: '/admin/tournaments', label: 'Tournaments', icon: '🏆' },
  { href: '/admin/leaderboard', label: 'Leaderboard', icon: '🥇' },
];

export default function Sidebar() {
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem('ngToken');
    router.push('/admin/login');
  };

  return (
    <aside style={{
      width: '240px', minHeight: '100vh',
      background: 'rgba(0,0,0,0.95)',
      borderRight: '1px solid rgba(201,168,76,0.2)',
      display: 'flex', flexDirection: 'column',
      position: 'fixed', top: 0, left: 0, zIndex: 50
    }}>
      {/* Logo */}
      <div style={{
        padding: '28px 24px',
        borderBottom: '1px solid rgba(201,168,76,0.2)',
        textAlign: 'center'
      }}>
        <div style={{
          fontFamily: 'Orbitron, sans-serif',
          color: '#c9a84c',
          fontSize: '18px',
          letterSpacing: '4px',
          fontWeight: 700
        }}>NG CLAN</div>
        <div style={{ color: '#444', fontSize: '10px', letterSpacing: '3px', marginTop: '4px' }}>ADMIN PANEL</div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '20px 0' }}>
        {navItems.map(item => {
          const active = router.pathname === item.href;
          return (
            <Link key={item.href} href={item.href} style={{
              display: 'flex', alignItems: 'center', gap: '12px',
              padding: '14px 24px',
              color: active ? '#c9a84c' : '#555',
              textDecoration: 'none',
              fontSize: '13px', letterSpacing: '2px', textTransform: 'uppercase',
              fontFamily: 'Rajdhani, sans-serif', fontWeight: 600,
              borderLeft: active ? '2px solid #c9a84c' : '2px solid transparent',
              background: active ? 'rgba(201,168,76,0.05)' : 'transparent',
              transition: 'all 0.2s ease'
            }}>
              <span>{item.icon}</span>
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div style={{ padding: '20px 24px', borderTop: '1px solid rgba(201,168,76,0.2)' }}>
        <button onClick={handleLogout} style={{
          width: '100%', padding: '12px',
          background: 'transparent',
          border: '1px solid rgba(255,50,50,0.3)',
          color: '#ff4444', cursor: 'pointer',
          fontFamily: 'Rajdhani, sans-serif',
          fontSize: '12px', letterSpacing: '3px', textTransform: 'uppercase',
          transition: 'all 0.3s ease'
        }}
          onMouseOver={e => e.target.style.background = 'rgba(255,50,50,0.1)'}
          onMouseOut={e => e.target.style.background = 'transparent'}
        >
          Logout
        </button>
        <Link href="/" style={{
          display: 'block', textAlign: 'center', marginTop: '12px',
          color: '#333', fontSize: '11px', letterSpacing: '2px',
          textDecoration: 'none', transition: 'color 0.3s ease'
        }}>← Back to Website</Link>
      </div>
    </aside>
  );
}
