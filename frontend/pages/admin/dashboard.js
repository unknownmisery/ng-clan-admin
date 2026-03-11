import { useEffect, useState } from 'react';
import Layout from '../../components/Layout';
import API from '../../utils/api';

const StatCard = ({ label, value, icon, color }) => (
  <div style={{
    background: 'rgba(255,255,255,0.02)',
    border: '1px solid rgba(201,168,76,0.2)',
    padding: '30px',
    position: 'relative',
    flex: 1
  }}>
    <div style={{
      position: 'absolute', top: 0, left: 0, right: 0, height: '2px',
      background: `linear-gradient(to right, transparent, ${color}, transparent)`
    }} />
    <div style={{ fontSize: '32px', marginBottom: '12px' }}>{icon}</div>
    <div style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '36px', color, marginBottom: '8px' }}>{value}</div>
    <div style={{ color: '#555', fontSize: '12px', letterSpacing: '3px', textTransform: 'uppercase' }}>{label}</div>
  </div>
);

export default function Dashboard() {
  const [stats, setStats] = useState({ announcements: 0, tournaments: 0, players: 0 });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [ann, tour, lead] = await Promise.all([
          API.get('/announcements/all'),
          API.get('/tournaments'),
          API.get('/leaderboard')
        ]);
        setStats({
          announcements: ann.data.length,
          tournaments: tour.data.length,
          players: lead.data.length
        });
      } catch (err) { console.error(err); }
    };
    fetchStats();
  }, []);

  return (
    <Layout title="⚡ DASHBOARD">
      <div style={{ display: 'flex', gap: '20px', marginBottom: '40px', flexWrap: 'wrap' }}>
        <StatCard label="Announcements" value={stats.announcements} icon="📢" color="#c9a84c" />
        <StatCard label="Tournaments" value={stats.tournaments} icon="🏆" color="#00ff88" />
        <StatCard label="Players Ranked" value={stats.players} icon="🥇" color="#5865F2" />
      </div>

      <div style={{
        background: 'rgba(255,255,255,0.02)',
        border: '1px solid rgba(201,168,76,0.2)',
        padding: '30px',
        position: 'relative'
      }}>
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: '2px',
          background: 'linear-gradient(to right, transparent, #c9a84c, transparent)'
        }} />
        <div style={{ fontFamily: 'Orbitron, sans-serif', color: '#c9a84c', fontSize: '14px', letterSpacing: '3px', marginBottom: '16px' }}>
          QUICK ACTIONS
        </div>
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          {[
            { href: '/admin/announcements', label: '+ New Announcement', color: '#c9a84c' },
            { href: '/admin/tournaments', label: '+ New Tournament', color: '#00ff88' },
            { href: '/admin/leaderboard', label: '+ Add Player', color: '#5865F2' },
          ].map(btn => (
            <a key={btn.href} href={btn.href} style={{
              padding: '12px 24px',
              border: `1px solid ${btn.color}`,
              color: btn.color, textDecoration: 'none',
              fontSize: '12px', letterSpacing: '2px', textTransform: 'uppercase',
              fontFamily: 'Rajdhani, sans-serif', fontWeight: 700,
              transition: 'all 0.3s ease'
            }}>
              {btn.label}
            </a>
          ))}
        </div>
      </div>
    </Layout>
  );
}
