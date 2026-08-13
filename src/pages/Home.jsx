import { Link } from 'react-router-dom';
import SearchBar from '../components/SearchBar';
import CategoryCard from '../components/CategoryCard';
import TopicGrid from '../components/TopicGrid';
import { CATEGORIES, getAllTopics } from '../data/topics';
import './Home.css';

const POPULAR_IDS = [
  'electricity-reaches-home',
  'transformer',
  'mcb',
  'ohms-law',
  'ac-vs-dc',
  'how-a-fan-works',
];

export default function Home() {
  const topics = getAllTopics();
  const popular = POPULAR_IDS.map((id) => topics.find((t) => t.id === id)).filter(Boolean);
  const fallbackPopular = popular.length >= 6 ? popular : topics.slice(0, 6);

  return (
    <>
      <section className="hero">
        <div className="hero-traces" aria-hidden="true">
          <svg viewBox="0 0 1200 500" preserveAspectRatio="none">
            <path className="trace trace-1" d="M0 380 H260 L300 340 H520 L560 300 H900 L940 260 H1200" />
            <path className="trace trace-2" d="M0 120 H180 L220 160 H460 L500 200 H760 L800 240 H1200" />
            <path className="trace trace-3" d="M60 500 V430 L100 400 H340 L380 360 V0" />
            <circle r="4" className="trace-dot">
              <animateMotion dur="6s" repeatCount="indefinite" path="M0 380 H260 L300 340 H520 L560 300 H900 L940 260 H1200" />
            </circle>
            <circle r="4" className="trace-dot" style={{ animationDelay: '1s' }}>
              <animateMotion dur="7s" repeatCount="indefinite" path="M0 120 H180 L220 160 H460 L500 200 H760 L800 240 H1200" />
            </circle>
          </svg>
        </div>

        <div className="container hero-inner">
          <span className="eyebrow">100% Offline Knowledge Base · No API · No Paid AI</span>
          <h1 className="hero-headline">
            Ask Electricity.<br />
            <span className="gradient-text">See How It Works.</span>
          </h1>
          <p className="hero-subtitle">
            Explore electrical engineering through interactive explanations, visual simulations
            and real-world examples.
          </p>

          <div className="hero-search">
            <SearchBar autoFocus size="lg" />
          </div>
        </div>
      </section>

      <section className="container section-block">
        <div className="section-heading">
          <span className="eyebrow">Browse by category</span>
          <h2>Six ways into the subject</h2>
        </div>
        <div className="category-grid">
          {CATEGORIES.map((cat) => (
            <CategoryCard
              key={cat.id}
              category={cat}
              count={topics.filter((t) => t.category === cat.id).length}
            />
          ))}
        </div>
      </section>

      <section className="container section-block">
        <div className="section-heading section-heading--row">
          <div>
            <span className="eyebrow">Popular topics</span>
            <h2>Start here</h2>
          </div>
          <Link to="/topics" className="btn btn-ghost">Explore All Topics</Link>
        </div>
        <TopicGrid topics={fallbackPopular} />
      </section>

      <section className="container section-block how-it-works">
        <div className="section-heading">
          <span className="eyebrow">How ElectroLens works</span>
          <h2>Question → Understanding, in five steps</h2>
        </div>
        <div className="flow-strip">
          {['Ask a question', 'Topic found in local database', 'Visual animation loads', 'Step-by-step explanation', 'Real-world example & key takeaways'].map((step, i) => (
            <div key={step} className="flow-step glass">
              <span className="flow-step__num">{String(i + 1).padStart(2, '0')}</span>
              <span>{step}</span>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
