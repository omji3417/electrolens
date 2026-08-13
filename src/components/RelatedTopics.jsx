import { Link } from 'react-router-dom';
import './RelatedTopics.css';

export default function RelatedTopics({ topics }) {
  if (!topics || topics.length === 0) return null;
  return (
    <div className="related-topics">
      {topics.map((t) => (
        <Link key={t.id} to={`/topic/${t.id}`} className="related-chip glass">
          <span>{t.icon}</span>
          <span>{t.title}</span>
        </Link>
      ))}
    </div>
  );
}
