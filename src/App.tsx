import React, { useState } from 'react';

function App() {
  const [command, setCommand] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const runDiagnostic = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!command.trim()) return;

    setIsLoading(true);
    try {
      const res = await fetch('/api/system/diagnostic', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ diaC: command.trim() })
      });
      const data = await res.json();

      if (res.ok) {
        setOutput(data.output);
      } else {
        setOutput(`Error: ${data.message || data.error}`);
      }
    } catch (err) {
      setOutput(`Failed to connect to backend: ${err instanceof Error ? err.message : String(err)}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      <header>
        <h1>System Diagnostics & Health</h1>
        <p>Enter a command to verify system environment and deployment health.</p>
      </header>

      <div style={{ marginTop: '2rem' }}>
        <form onSubmit={runDiagnostic} style={{ display: 'flex', gap: '10px' }}>
          <input
            type="text"
            value={command}
            onChange={(e) => setCommand(e.target.value)}
            placeholder="e.g., uptime, ls, env, whoami"
            style={{ flex: 1, padding: '10px', fontSize: '1rem' }}
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading}
            style={{ padding: '10px 20px', cursor: 'pointer' }}
          >
            {isLoading ? 'Running...' : 'Run'}
          </button>
        </form>
      </div>

      <div style={{ marginTop: '2rem' }}>
        <pre style={{
          backgroundColor: '#1e1e1e',
          color: '#d4d4d4',
          padding: '1.5rem',
          borderRadius: '4px',
          minHeight: '200px',
          overflowX: 'auto',
          whiteSpace: 'pre-wrap',
          wordBreak: 'break-all'
        }}>
          {output || 'Output will appear here...'}
        </pre>
      </div>
    </div>
  );
}

export default App;
