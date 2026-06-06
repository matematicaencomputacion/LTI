import { useEffect, useState } from 'react';
import { fetchHealth } from '@/api/health';

type Status = 'loading' | 'ok' | 'error';

export function App() {
  const [backendStatus, setBackendStatus] = useState<Status>('loading');
  const [dbStatus, setDbStatus] = useState<Status>('loading');

  useEffect(() => {
    let cancelled = false;

    fetchHealth()
      .then((health) => {
        if (cancelled) return;
        setBackendStatus(health.status === 'ok' ? 'ok' : 'error');
        setDbStatus(health.db ? 'ok' : 'error');
      })
      .catch(() => {
        if (cancelled) return;
        setBackendStatus('error');
        setDbStatus('error');
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <main style={{ fontFamily: 'system-ui, sans-serif', padding: '2rem' }}>
      <h1>LTI</h1>
      <p>Backend: {backendStatus === 'ok' ? 'OK' : backendStatus === 'loading' ? '…' : 'ERROR'}</p>
      <p>DB: {dbStatus === 'ok' ? 'OK' : dbStatus === 'loading' ? '…' : 'ERROR'}</p>
    </main>
  );
}

export default App;
