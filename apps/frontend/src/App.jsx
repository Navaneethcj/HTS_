import { useState } from 'react';
import './App.css';

function App() {
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const checkBackend = async () => {
    setLoading(true);
    setStatus(null);
    try {
      const res = await fetch('/api/health/db');
      const data = await res.json();
      setStatus(res.ok ? `Connected — DB time: ${data.dbTime}` : `Error: ${data.message}`);
    } catch (err) {
      setStatus(`Request failed: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <h1>React + Vite / Express / PostgreSQL</h1>
      <p>Empty starter app. Use this to confirm the stack is wired up correctly.</p>
      <button onClick={checkBackend} disabled={loading}>
        {loading ? 'Checking...' : 'Check backend + DB connection'}
      </button>
      {status && <p className="status">{status}</p>}
    </div>
  );
}

export default App;
