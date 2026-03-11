import Sidebar from './Sidebar';
import { useEffect } from 'react';
import { useRouter } from 'next/router';

export default function Layout({ children, title }) {
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('ngToken');
    if (!token) router.push('/admin/login');
  }, []);

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar />
      <main style={{ marginLeft: '240px', flex: 1, padding: '40px', minHeight: '100vh' }}>
        {title && (
          <div style={{ marginBottom: '32px', paddingBottom: '20px', borderBottom: '1px solid rgba(201,168,76,0.2)' }}>
            <h1 style={{
              fontFamily: 'Orbitron, sans-serif',
              color: '#c9a84c', fontSize: '22px', letterSpacing: '4px'
            }}>{title}</h1>
          </div>
        )}
        {children}
      </main>
    </div>
  );
}
