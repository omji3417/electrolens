import { Link } from 'react-router-dom';
import './CategoryCard.css';

export default function CategoryCard({ category, count }) {
  return (
    <Link to={`/topics?cat=${category.id}`} className="cat-card glass">
      <span className="cat-card__icon">{category.icon}</span>
      <div>
        <h3 className="cat-card__title">{category.label}</h3>
        <p className="cat-card__count">{count} topics</p>
      </div>
      <span className="cat-card__glow" aria-hidden="true"></span>
    </Link>
  );
}
