import { useEffect, useState } from 'react';
import Layout from '../../components/Layout';
import API from '../../utils/api';

const emptyForm = { name: '', game: 'Delta Force', date: '', prizePool: '', maxPlayers: '', status: 'Upcoming' };

const statusColors = { Upcoming: '#c9a84c', Live: '#00ff88', Finished: '#555' };

export default function Tournaments() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editing, setEditing] = useState(null);

  const fetchAll = async () => {
    const res = await API.get('/tournaments');
    setItems(res.data);
  };

  useEffect(() => { fetchAll(); }, []);

  const handleSubmit = async () => {
    if (!form.name || !form.date || !form.prizePool) return alert('Fill all required fields!');
    try {
      if (editing) {
        await API.put(`/tournaments/${editing}`, form);
        setEditing(null);
      } else {
        await API.post('/tournaments', form);
      }
      setForm(emptyForm);
      fetchAll();
    } catch (err) { alert('Error saving'); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this tournament?')) return;
    await API.delete(`/tournaments/${id}`);
    fetchAll();
  };

  const handleEdit = (item) => {
    setEditing(item._id);
    setForm({
      name: item.name, game: item.game,
      date: item.date?.split('T')[0] || '',
      prizePool: item.prizePool,
      maxPlayers: item.maxPlayers,
      status: item.status
    });
  };

  const inputStyle = { width: '100%', padding: '12px 14px', marginBottom: '12px', display: 'block', fontSize: '14px' };

  return (
    <Layout title="🏆 TOURNAMENTS">
      {/* Form */}
      <div style={{
        background: 'rgba(255,255,255,0.02)',
        border: '1px solid rgba(201,168,76,0.2)',
        padding: '28px', marginBottom: '32px', position: 'relative'
      }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: 'linear-gradient(to right, transparent, #00ff88, transparent)' }} />
        <div style={{ fontFamily: 'Orbitron, sans-serif', color: '#00ff88', fontSize: '13px', letterSpacing: '3px', marginBottom: '20px' }}>
          {editing ? '✏️ EDIT TOURNAMENT' : '+ CREATE TOURNAMENT'}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          <input placeholder="Tournament Name *" value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })} style={{ ...inputStyle, marginBottom: 0 }} />
          <input placeholder="Game Title" value={form.game}
            onChange={e => setForm({ ...form, game: e.target.value })} style={{ ...inputStyle, marginBottom: 0 }} />
          <input type="date" value={form.date}
            onChange={e => setForm({ ...form, date: e.target.value })} style={{ ...inputStyle, marginBottom: 0 }} />
          <input placeholder="Prize Pool (e.g. $500)" value={form.prizePool}
            onChange={e => setForm({ ...form, prizePool: e.target.value })} style={{ ...inputStyle, marginBottom: 0 }} />
          <input type="number" placeholder="Max Players" value={form.maxPlayers}
            onChange={e => setForm({ ...form, maxPlayers: e.target.value })} style={{ ...inputStyle, marginBottom: 0 }} />
          <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}
            style={{ ...inputStyle, marginBottom: 0 }}>
            <option>Upcoming</option>
            <option>Live</option>
            <option>Finished</option>
          </select>
        </div>

        <div style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
          <button onClick={handleSubmit} style={{
            padding: '11px 28px', background: 'transparent',
            border: '1px solid #00ff88', color: '#00ff88',
            fontFamily: 'Orbitron, sans-serif', fontSize: '11px',
            letterSpacing: '3px', textTransform: 'uppercase', cursor: 'pointer'
          }}>{editing ? 'Update' : 'Create'}</button>
          {editing && (
            <button onClick={() => { setEditing(null); setForm(emptyForm); }} style={{
              padding: '11px 20px', background: 'transparent',
              border: '1px solid #555', color: '#555',
              fontSize: '11px', letterSpacing: '2px', cursor: 'pointer'
            }}>Cancel</button>
          )}
        </div>
      </div>

      {/* List */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '16px' }}>
        {items.length === 0 && (
          <div style={{ color: '#333', textAlign: 'center', padding: '40px', border: '1px dashed rgba(255,255,255,0.05)', fontSize: '13px', letterSpacing: '2px', gridColumn: '1/-1' }}>
            No tournaments yet
          </div>
        )}
        {items.map(item => (
          <div key={item._id} style={{
            background: 'rgba(255,255,255,0.02)',
            border: '1px solid rgba(201,168,76,0.15)',
            padding: '24px', position: 'relative'
          }}>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: `linear-gradient(to right, transparent, ${statusColors[item.status]}, transparent)` }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
              <span style={{ fontFamily: 'Orbitron, sans-serif', color: '#c9a84c', fontSize: '13px', letterSpacing: '2px' }}>{item.name}</span>
              <span style={{ padding: '3px 10px', border: `1px solid ${statusColors[item.status]}40`, color: statusColors[item.status], fontSize: '10px', letterSpacing: '2px' }}>{item.status}</span>
            </div>
            <div style={{ color: '#555', fontSize: '13px', lineHeight: 2, letterSpacing: '1px' }}>
              <div>🎮 {item.game}</div>
              <div>📅 {new Date(item.date).toLocaleDateString()}</div>
              <div>💰 {item.prizePool}</div>
              <div>👥 {item.maxPlayers} players</div>
            </div>
            <div style={{ display: 'flex', gap: '8px', marginTop: '16px' }}>
              <button onClick={() => handleEdit(item)} style={{
                flex: 1, padding: '8px', background: 'transparent',
                border: '1px solid rgba(100,100,255,0.4)', color: '#8888ff',
                fontSize: '11px', letterSpacing: '2px', cursor: 'pointer'
              }}>Edit</button>
              <button onClick={() => handleDelete(item._id)} style={{
                flex: 1, padding: '8px', background: 'transparent',
                border: '1px solid rgba(255,50,50,0.3)', color: '#ff4444',
                fontSize: '11px', letterSpacing: '2px', cursor: 'pointer'
              }}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </Layout>
  );
}
