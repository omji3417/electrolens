import { useMemo, useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import SearchBar from '../components/SearchBar';
import TopicGrid from '../components/TopicGrid';
import { CATEGORIES, getAllTopics, searchTopics } from '../data/topics';
import './Topics.css';

export default function Topics() {
  const [params, setParams] = useSearchParams();
  const urlQuery = params.get('q') || '';
  const urlCat = params.get('cat') || 'all';

  const [query, setQuery] = useState(urlQuery);
  const [activeCat, setActiveCat] = useState(urlCat);

  useEffect(() => { setQuery(urlQuery); }, [urlQuery]);
  useEffect(() => { setActiveCat(urlCat); }, [urlCat]);

  const allTopics = getAllTopics();

  const filtered = useMemo(() => {
    let list = query.trim() ? searchTopics(query) : allTopics;
    if (activeCat !== 'all') list = list.filter((t) => t.category === activeCat);
    return list;
  }, [query, activeCat, allTopics]);

  function selectCategory(id) {
    setActiveCat(id);
    const next = new URLSearchParams(params);
    if (id === 'all') next.delete('cat'); else next.set('cat', id);
    setParams(next, { replace: true });
  }

  return (
    <div className="container topics-page">
      <div className="topics-hero">
        <span className="eyebrow">70+ verified topics</span>
        <h1>Explore All Topics</h1>
        <p className="topics-sub">
          Search the local knowledge base or filter by category — every explanation below is
          static, verified content, not a live AI response.
        </p>
        <div className="topics-search">
          <SearchBar size="sm" />
        </div>
      </div>

      <div className="cat-filter-row scrollbar-hide">
        <button
          className={`cat-chip ${activeCat === 'all' ? 'cat-chip--active' : ''}`}
          onClick={() => selectCategory('all')}
        >
          All Topics
        </button>
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            className={`cat-chip ${activeCat === c.id ? 'cat-chip--active' : ''}`}
            onClick={() => selectCategory(c.id)}
          >
            {c.icon} {c.label}
          </button>
        ))}
      </div>

      {query.trim() && (
        <p className="results-meta">
          {filtered.length > 0
            ? `${filtered.length} result${filtered.length === 1 ? '' : 's'} for "${query}"`
            : `No exact topic found for "${query}"`}
        </p>
      )}

      <TopicGrid
        topics={filtered}
        emptyMessage={
          query.trim()
            ? 'No verified explanation is available for this question yet. Try a broader keyword, or browse a category below.'
            : 'No topics in this category yet.'
        }
      />

      {query.trim() && filtered.length === 0 && (
        <div className="fallback-suggestions">
          <p className="eyebrow">Related topics you might mean</p>
          <TopicGrid topics={allTopics.slice(0, 6)} />
        </div>
      )}
    </div>
  );
}
