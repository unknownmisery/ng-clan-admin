import { useState } from 'react';
import { useRouter } from 'next/router';
import API from '../../utils/api';

export default function Login() {
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await API.post('/auth/login', form);
      localStorage.setItem('ngToken', res.data.token);
      router.push('/admin/dashboard');
    } catch (err) {
      setError('⚠ Access Denied — Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh', background: '#000',
      display: 'flex', justifyContent: 'center', alignItems: 'center',
      fontFamily: 'Rajdhani, sans-serif'
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@400;600;700&family=Orbitron:wght@400;700;900&display=swap');
        * { box-sizing: border-box; }
        input { background: rgba(255,255,255,0.03); border: 1px solid rgba(201,168,76,0.3); color: #fff; outline: none; font-family: Rajdhani, sans-serif; transition: border-color 0.3s; }
        input:focus { border-color: #c9a84c; }
        input::placeholder { color: #444; }
        @keyframes glow { from { text-shadow: 0 0 10px rgba(201,168,76,0.5); } to { text-shadow: 0 0 30px rgba(201,168,76,1); } }
      `}</style>

      <div style={{
        width: '400px',
        background: 'rgba(0,0,0,0.9)',
        border: '1px solid rgba(201,168,76,0.4)',
        padding: '50px 40px',
        position: 'relative',
        textAlign: 'center'
      }}>
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: '2px',
          background: 'linear-gradient(to right, transparent, #c9a84c, transparent)'
        }} />

        <div style={{
          fontFamily: 'Orbitron, sans-serif',
          color: '#c9a84c', fontSize: '24px',
          letterSpacing: '6px', marginBottom: '8px',
          animation: 'glow 2s ease-in-out infinite alternate'
        }}>NG CLAN</div>
        <div style={{ color: '#444', fontSize: '11px', letterSpacing: '4px', marginBottom: '40px' }}>
          COMMAND CENTER
        </div>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Username"
            value={form.username}
            onChange={e => setForm({ ...form, username: e.target.value })}
            style={{
              width: '100%', padding: '14px 16px',
              fontSize: '14px', letterSpacing: '2px',
              marginBottom: '12px', display: 'block'
            }}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={e => setForm({ ...form, password: e.target.value })}
            style={{
              width: '100%', padding: '14px 16px',
              fontSize: '14px', letterSpacing: '2px',
              marginBottom: '20px', display: 'block'
            }}
            required
          />

          {error && (
            <div style={{ color: '#ff4444', fontSize: '12px', letterSpacing: '2px', marginBottom: '16px' }}>
              {error}
            </div>
          )}

          <button type="submit" disabled={loading} style={{
            width: '100%', padding: '14px',
            background: 'transparent',
            border: '1px solid #c9a84c',
            color: '#c9a84c',
            fontFamily: 'Orbitron, sans-serif',
            fontSize: '12px', letterSpacing: '4px', textTransform: 'uppercase',
            cursor: 'pointer', transition: 'all 0.3s ease'
          }}
            onMouseOver={e => { e.target.style.background = '#c9a84c'; e.target.style.color = '#000'; }}
            onMouseOut={e => { e.target.style.background = 'transparent'; e.target.style.color = '#c9a84c'; }}
          >
            {loading ? 'Accessing...' : 'Enter Dashboard'}
          </button>
        </form>
      </div>
    </div>
  );
}
