import { useState } from 'react';

const API_URL = 'http://127.0.0.1:8000/ai-response';

function App() {
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const handleSubmit = async () => {
    if (!prompt.trim()) {
      setError('Please enter hiring details first.');
      return;
    }

    setLoading(true);
    setError('');
    setResponse('');

    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, temperature: 0.7, max_tokens: 500 }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.detail || 'Something went wrong');
      }

      setResponse(data.response || '');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unexpected error');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    if (!response) {
      return;
    }

    try {
      await navigator.clipboard.writeText(response);
      setError('');
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setError('Unable to copy to clipboard.');
      setCopied(false);
    }
  };

  return (
    <div className="popup-shell">
      <div className="hero-card">
        <div className="badge">Recruitment Email Assistant</div>
        <h1>Turn hiring notes into polished outreach emails</h1>
        <p>Paste a JD, LinkedIn post, or hiring note and generate a ready-to-send email in seconds.</p>
      </div>

      <div className="panel">
        <label htmlFor="prompt">Hiring details</label>
        <textarea
          id="prompt"
          rows={8}
          value={prompt}
          onChange={(event) => setPrompt(event.target.value)}
          placeholder="Example: We are hiring a Python developer with FastAPI experience for a remote role..."
        />

        <button onClick={handleSubmit} disabled={loading}>
          {loading ? 'Generating...' : 'Generate Email'}
        </button>

        {error ? <div className="error-box">{error}</div> : null}

        {response ? (
          <div className="result-box">
            <div className="result-header">
              <h3>Generated Email</h3>
              <button className="copy-button" onClick={handleCopy}>
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>
            <pre>{response}</pre>
          </div>
        ) : null}
      </div>
    </div>
  );
}

export default App;
