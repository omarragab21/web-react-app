import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [userInput, setUserInput] = useState('');
  const [improvedPrompt, setImprovedPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const [typedOutput, setTypedOutput] = useState('');

  // Typewriter effect for output
  useEffect(() => {
    if (improvedPrompt) {
      let i = 0;
      const speed = 10;
      setTypedOutput('');
      const interval = setInterval(() => {
        if (i < improvedPrompt.length) {
          setTypedOutput((prev) => prev + improvedPrompt.charAt(i));
          i++;
        } else {
          clearInterval(interval);
        }
      }, speed);
      return () => clearInterval(interval);
    }
  }, [improvedPrompt]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!userInput.trim()) return setError('COMMAND::EMPTY');

    setIsLoading(true);
    setError('');
    setImprovedPrompt('');
    setTypedOutput('');
    setCopied(false);

    try {
      const response = await fetch('http://localhost:3001/api/improve-prompt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userInput }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'SYSTEM::FAILURE');

      setImprovedPrompt(data.improvedPrompt);
    } catch (err) {
      setError(err.message || 'SYSTEM::CRITICAL_ERROR');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(improvedPrompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('SYSTEM::COPY_FAIL', err);
    }
  };

  return (
    <div className="app-container">
      <div className="content-wrapper">
        {/* Header Section */}
        <header className="header-section">
          <h1 className="app-title">Vibe Coder</h1>
          <p className="app-subtitle">A prompt improver for website design</p>
          <p className="app-description">Enter a simple website idea and get a detailed prompt for a website design</p>
        </header>

        {/* Input Section */}
        <form className="input-section" onSubmit={handleSubmit}>
          <textarea 
            className="user-input" 
            placeholder="Enter a simple website idea... e.g., A site for a local coffee shop"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            disabled={isLoading}
            rows="5"
          />
          <button 
            type="submit" 
            className="submit-button" 
            disabled={isLoading || !userInput.trim()}
          >
            {isLoading ? 'Improving...' : 'Improve Prompt'}
          </button>
        </form>

        {/* Error Message */}
        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        {/* Output Section */}
        {improvedPrompt && (
          <div className="output-container">
            <div className="output-header">
              <h2 className="output-title">Enhanced Design Prompt</h2>
              <button 
                className="copy-button" 
                onClick={handleCopy}
                disabled={!improvedPrompt}
              >
                {copied ? '✓ Copied!' : 'Copy to Clipboard'}
              </button>
            </div>
            <div className="output-content">
              <p className="output-text">{improvedPrompt}</p>
            </div>
            {copied && (
              <div className="copied-message">Copied to clipboard!</div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
