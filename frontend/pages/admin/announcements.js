import { useEffect, useState } from 'react';
import Layout from '../../components/Layout';
import API from '../../utils/api';

const emptyForm = { title: '', content: '', image: '', published: false };

export default function Announcements() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editing, setEditing] = useState(null);

  const fetchAll = async () => {
    const res = await API.get('/announcements/all');
    setItems(res.data);
  };

  useEffect(() => { fetchAll(); }, []);

  const handleSubmit = async () => {
    if (!form.title || !form.content) return alert('Fill in title and content!');
    try {
      if (editing) {
        await API.put(`/announcements/${editing}`, form);
        setEditing(null);
      } else {
        await API.post('/announcements', form);
      }
      setForm(emptyForm);
      fetchAll();
    } catch (err) { alert('Error saving'); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this announcement?')) return;
    await API.delete(`/announcements/${id}`);
    fetchAll();
  };

  const handleEdit = (item) => {
    setEditing(item._id);
    setForm({ title: item.title, content: item.content, image: item.image, published: item.published });
  };

  const togglePublish = async (item) => {
    await API.put(`/announcements/${item._id}`, { ...item, published: !item.published });
    fetchAll();
  };

  const inputStyle = {
    width: '100%', padding: '12px 14px',
    marginBottom: '12px', display: 'block',
    fontSize: '14px', letterSpacing: '1px'
  };

  return (
    <Layout title="📢 ANNOUNCEMENTS">
      {/* Form */}
      <div style={{
        background: 'rgba(255,255,255,0.02)',
        border: '1px solid rgba(201,168,76,0.2)',
        padding: '28px', marginBottom: '32px', position: 'relative'
      }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: 'linear-gradient(to right, transparent, #c9a84c, transparent)' }} />
        <div style={{ fontFamily: 'Orbitron, sans-serif', color: '#c9a84c', fontSize: '13px', letterSpacing: '3px', marginBottom: '20px' }}>
          {editing ? '✏️ EDIT ANNOUNCEMENT' : '+ CREATE ANNOUNCEMENT'}
        </div>

        <input type="text" placeholder="Title" value={form.title}
          onChange={e => setForm({ ...form, title: e.target.value })} style={inputStyle} />
        <textarea placeholder="Content..." value={form.content}
          onChange={e => setForm({ ...form, content: e.target.value })}
          style={{ ...inputStyle, height: '100px', resize: 'vertical' }} />
        <input type="text" placeholder="Image URL (optional)" value={form.image}
          onChange={e => setForm({ ...form, image: e.target.value })} style={inputStyle} />

        <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginTop: '8px' }}>
          <label style={{ color: '#666', fontSize: '13px', letterSpacing: '1px', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
            <input type="checkbox" checked={form.published}
              onChange={e => setForm({ ...form, published: e.target.checked })}
              style={{ width: 'auto', accentColor: '#c9a84c' }} />
            Publish immediately
          </label>

          <button onClick={handleSubmit} style={{
            padding: '11px 28px', background: 'transparent',
            border: '1px solid #c9a84c', color: '#c9a84c',
            fontFamily: 'Orbitron, sans-serif', fontSize: '11px',
            letterSpacing: '3px', textTransform: 'uppercase', cursor: 'pointer'
          }}>
            {editing ? 'Update' : 'Publish'}
          </button>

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
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {items.length === 0 && (
          <div style={{ color: '#333', textAlign: 'center', padding: '40px', border: '1px dashed rgba(255,255,255,0.05)', fontSize: '13px', letterSpacing: '2px' }}>
            No announcements yet
          </div>
        )}
        {items.map(item => (
          <div key={item._id} style={{
            background: 'rgba(255,255,255,0.02)',
            border: '1px solid rgba(201,168,76,0.15)',
            padding: '20px', position: 'relative'
          }}>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '1px', background: 'linear-gradient(to right, transparent, #c9a84c, transparent)' }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px' }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: 'Orbitron, sans-serif', color: '#c9a84c', fontSize: '13px', letterSpacing: '2px', marginBottom: '8px' }}>
                  {item.title}
                </div>
                <div style={{ color: '#666', fontSize: '14px', lineHeight: 1.6 }}>{item.content}</div>
                <div style={{ color: '#333', fontSize: '11px', letterSpacing: '2px', marginTop: '10px' }}>
                  {new Date(item.createdAt).toLocaleDateString()}
                </div>
              </div>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
                <span style={{
                  padding: '4px 10px', fontSize: '10px', letterSpacing: '2px',
                  border: `1px solid ${item.published ? 'rgba(0,255,136,0.4)' : 'rgba(255,255,255,0.1)'}`,
                  color: item.published ? '#00ff88' : '#444'
                }}>
                  {item.published ? 'Published' : 'Draft'}
                </span>
                <button onClick={() => togglePublish(item)} style={{
                  padding: '6px 14px', background: 'transparent',
                  border: '1px solid rgba(201,168,76,0.3)', color: '#c9a84c',
                  fontSize: '10px', letterSpacing: '2px', cursor: 'pointer'
                }}>
                  {item.published ? 'Unpublish' : 'Publish'}
                </button>
                <button onClick={() => handleEdit(item)} style={{
                  padding: '6px 14px', background: 'transparent',
                  border: '1px solid rgba(100,100,255,0.4)', color: '#8888ff',
                  fontSize: '10px', letterSpacing: '2px', cursor: 'pointer'
                }}>Edit</button>
                <button onClick={() => handleDelete(item._id)} style={{
                  padding: '6px 14px', background: 'transparent',
                  border: '1px solid rgba(255,50,50,0.3)', color: '#ff4444',
                  fontSize: '10px', letterSpacing: '2px', cursor: 'pointer'
                }}>Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Layout>
  );
}
