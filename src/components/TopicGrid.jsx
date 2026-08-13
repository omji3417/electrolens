import TopicCard from './TopicCard';
import './TopicGrid.css';

export default function TopicGrid({ topics, emptyMessage }) {
  if (!topics || topics.length === 0) {
    return (
      <div className="topic-grid-empty glass">
        <p>{emptyMessage || 'No verified explanation is available for this question yet.'}</p>
      </div>
    );
  }
  return (
    <div className="topic-grid">
      {topics.map((t) => (
        <TopicCard key={t.id} topic={t} />
      ))}
    </div>
  );
}
