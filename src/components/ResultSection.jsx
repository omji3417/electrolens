import './ResultSection.css';

export default function ResultSection({ icon, title, children, tone = 'default', className = '' }) {
  return (
    <section className={`result-section result-section--${tone} glass ${className}`}>
      <h2 className="result-section__title">
        {icon && <span className="result-section__icon">{icon}</span>}
        {title}
      </h2>
      <div className="result-section__body">{children}</div>
    </section>
  );
}
