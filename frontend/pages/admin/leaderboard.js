import { useEffect, useState } from 'react';
import Layout from '../../components/Layout';
import API from '../../utils/api';

const emptyForm = { playerName: '', clanTag: '几弓×', points: 0, kills: 0, wins: 0 };

export default function Leaderboard() {
  const [players, setPlayers] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editing, setEditing] = useState(null);

  const fetchAll = async () => {
    const res = await API.get('/leaderboard');
    setPlayers(res.data);
  };

  useEffect(() => { fetchAll(); }, []);

  const handleSubmit = async () => {
    if (!form.playerName) return alert('Enter player name!');
    try {
      if (editing) {
        await API.put(`/leaderboard/${editing}`, form);
        setEditing(null);
      } else {
        await API.post('/leaderboard', form);
      }
      setForm(emptyForm);
      fetchAll();
    } catch (err) { alert('Error saving'); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Remove this player?')) return;
    await API.delete(`/leaderboard/${id}`);
    fetchAll();
  };

  const handleEdit = (p) => {
    setEditing(p._id);
    setForm({ playerName: p.playerName, clanTag: p.clanTag, points: p.points, kills: p.kills, wins: p.wins });
  };

  const rankColors = ['#FFD700', '#C0C0C0', '#CD7F32'];
  const inputStyle = { padding: '11px 14px', fontSize: '14px' };

  return (
    <Layout title="🥇 LEADERBOARD">
      {/* Form */}
      <div style={{
        background: 'rgba(255,255,255,0.02)',
        border: '1px solid rgba(201,168,76,0.2)',
        padding: '28px', marginBottom: '32px', position: 'relative'
      }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: 'linear-gradient(to right, transparent, #5865F2, transparent)' }} />
        <div style={{ fontFamily: 'Orbitron, sans-serif', color: '#5865F2', fontSize: '13px', letterSpacing: '3px', marginBottom: '20px' }}>
          {editing ? '✏️ EDIT PLAYER' : '+ ADD PLAYER'}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '12px' }}>
          <input placeholder="Player Name *" value={form.playerName}
            onChange={e => setForm({ ...form, playerName: e.target.value })} style={inputStyle} />
          <input placeholder="Clan Tag" value={form.clanTag}
            onChange={e => setForm({ ...form, clanTag: e.target.value })} style={inputStyle} />
          <input type="number" placeholder="Points" value={form.points}
            onChange={e => setForm({ ...form, points: +e.target.value })} style={inputStyle} />
          <input type="number" placeholder="Kills" value={form.kills}
            onChange={e => setForm({ ...form, kills: +e.target.value })} style={inputStyle} />
          <input type="number" placeholder="Wins" value={form.wins}
            onChange={e => setForm({ ...form, wins: +e.target.value })} style={inputStyle} />
        </div>

        <div style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
          <button onClick={handleSubmit} style={{
            padding: '11px 28px', background: 'transparent',
            border: '1px solid #5865F2', color: '#5865F2',
            fontFamily: 'Orbitron, sans-serif', fontSize: '11px',
            letterSpacing: '3px', cursor: 'pointer'
          }}>{editing ? 'Update' : 'Add Player'}</button>
          {editing && (
            <button onClick={() => { setEditing(null); setForm(emptyForm); }} style={{
              padding: '11px 20px', background: 'transparent',
              border: '1px solid #555', color: '#555',
              fontSize: '11px', letterSpacing: '2px', cursor: 'pointer'
            }}>Cancel</button>
          )}
        </div>
      </div>

      {/* Leaderboard Table */}
      <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(201,168,76,0.15)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: 'linear-gradient(to right, transparent, #5865F2, transparent)' }} />

        {/* Header */}
        <div style={{
          display: 'grid', gridTemplateColumns: '60px 1fr 120px 100px 80px 80px 120px',
          padding: '14px 20px', borderBottom: '1px solid rgba(255,255,255,0.05)',
          color: '#444', fontSize: '11px', letterSpacing: '3px', textTransform: 'uppercase',
          fontFamily: 'Orbitron, sans-serif'
        }}>
          <span>Rank</span><span>Player</span><span>Clan</span>
          <span>Points</span><span>Kills</span><span>Wins</span><span>Actions</span>
        </div>

        {players.length === 0 && (
          <div style={{ color: '#333', textAlign: 'center', padding: '40px', fontSize: '13px', letterSpacing: '2px' }}>
            No players yet
          </div>
        )}

        {players.map((p, i) => (
          <div key={p._id} style={{
            display: 'grid', gridTemplateColumns: '60px 1fr 120px 100px 80px 80px 120px',
            padding: '16px 20px', borderBottom: '1px solid rgba(255,255,255,0.03)',
            alignItems: 'center', transition: 'background 0.2s',
          }}
            onMouseOver={e => e.currentTarget.style.background = 'rgba(255,255,255,0.02)'}
            onMouseOut={e => e.currentTarget.style.background = 'transparent'}
          >
            <span style={{
              fontFamily: 'Orbitron, sans-serif', fontSize: '16px',
              color: rankColors[i] || '#555', fontWeight: 700
            }}>#{i + 1}</span>
            <span style={{ color: '#ddd', fontSize: '15px', letterSpacing: '1px', fontWeight: 600 }}>{p.playerName}</span>
            <span style={{ color: '#c9a84c', fontSize: '13px', letterSpacing: '1px' }}>{p.clanTag}</span>
            <span style={{ color: '#00ff88', fontSize: '15px', fontWeight: 700 }}>{p.points}</span>
            <span style={{ color: '#666', fontSize: '14px' }}>{p.kills}</span>
            <span style={{ color: '#666', fontSize: '14px' }}>{p.wins}</span>
            <div style={{ display: 'flex', gap: '6px' }}>
              <button onClick={() => handleEdit(p)} style={{
                padding: '5px 10px', background: 'transparent',
                border: '1px solid rgba(100,100,255,0.4)', color: '#8888ff',
                fontSize: '10px', cursor: 'pointer'
              }}>Edit</button>
              <button onClick={() => handleDelete(p._id)} style={{
                padding: '5px 10px', background: 'transparent',
                border: '1px solid rgba(255,50,50,0.3)', color: '#ff4444',
                fontSize: '10px', cursor: 'pointer'
              }}>Del</button>
            </div>
          </div>
        ))}
      </div>
    </Layout>
  );
}
