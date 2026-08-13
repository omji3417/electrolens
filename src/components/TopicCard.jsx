import { Link } from 'react-router-dom';
import { CATEGORIES } from '../data/topics';
import './TopicCard.css';

export default function TopicCard({ topic }) {
  const cat = CATEGORIES.find((c) => c.id === topic.category);
  return (
    <Link to={`/topic/${topic.id}`} className="topic-card glass">
      <div className="topic-card__top">
        <span className="topic-card__icon">{topic.icon}</span>
        {cat && <span className="topic-card__cat">{cat.icon} {cat.label}</span>}
      </div>
      <h3 className="topic-card__title">{topic.title}</h3>
      <p className="topic-card__desc">{topic.shortDescription}</p>
      <span className="topic-card__cta">
        Learn <span className="arrow">→</span>
      </span>
    </Link>
  );
}
