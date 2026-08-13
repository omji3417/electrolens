import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { searchTopics } from '../data/topics';
import './SearchBar.css';

const EXAMPLES = [
  'How does electricity reach our home?',
  'How does a transformer work?',
  'Why does an MCB trip?',
  'How does a refrigerator work?',
];

export default function SearchBar({ autoFocus = false, size = 'lg' }) {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [activeIdx, setActiveIdx] = useState(-1);
  const navigate = useNavigate();
  const wrapRef = useRef(null);

  const results = query.trim().length > 0 ? searchTopics(query).slice(0, 6) : [];

  useEffect(() => {
    function onClick(e) {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  function goToSearch(q) {
    const term = (q ?? query).trim();
    if (!term) return;
    navigate(`/topics?q=${encodeURIComponent(term)}`);
    setOpen(false);
  }

  function handleKeyDown(e) {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIdx((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIdx((i) => Math.max(i - 1, -1));
    } else if (e.key === 'Enter') {
      if (activeIdx >= 0 && results[activeIdx]) {
        navigate(`/topic/${results[activeIdx].id}`);
        setOpen(false);
      } else {
        goToSearch();
      }
    } else if (e.key === 'Escape') {
      setOpen(false);
    }
  }

  return (
    <div className={`search-wrap search-wrap--${size}`} ref={wrapRef}>
      <div className="search-bar">
        <svg className="search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none">
          <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
          <path d="M20 20L16.5 16.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <input
          type="text"
          value={query}
          placeholder="Ask an electrical question..."
          onChange={(e) => { setQuery(e.target.value); setOpen(true); setActiveIdx(-1); }}
          onFocus={() => setOpen(true)}
          onKeyDown={handleKeyDown}
          autoFocus={autoFocus}
          aria-label="Ask an electrical question"
        />
        <button className="btn btn-primary search-btn" onClick={() => goToSearch()}>
          Explore
        </button>
      </div>

      {open && results.length > 0 && (
        <ul className="search-suggestions glass">
          {results.map((t, i) => (
            <li key={t.id}>
              <button
                className={i === activeIdx ? 'active' : ''}
                onMouseEnter={() => setActiveIdx(i)}
                onClick={() => { navigate(`/topic/${t.id}`); setOpen(false); }}
              >
                <span className="suggestion-icon">{t.icon}</span>
                <span>
                  <span className="suggestion-title">{t.title}</span>
                  <span className="suggestion-desc">{t.shortDescription}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}

      {open && query.trim().length > 0 && results.length === 0 && (
        <div className="search-suggestions glass search-suggestions--empty">
          No exact topic found for "{query}". Try a related keyword like "motor", "circuit" or "safety".
        </div>
      )}

      {size === 'lg' && (
        <div className="search-examples">
          {EXAMPLES.map((ex) => (
            <button key={ex} className="example-chip" onClick={() => goToSearch(ex)}>
              {ex}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
