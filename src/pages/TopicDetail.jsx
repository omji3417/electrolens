import { useEffect, useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import ElectricalAnimation from '../components/ElectricalAnimation';
import ResultSection from '../components/ResultSection';
import RelatedTopics from '../components/RelatedTopics';
import LoadingAnimation from '../components/LoadingAnimation';
import { getTopicById, getRelatedTopics, CATEGORIES } from '../data/topics';
import './TopicDetail.css';

export default function TopicDetail({ setHeaderLoading }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const topic = getTopicById(id);
  const [loading, setLoading] = useState(true);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    setLoading(true);
    setActiveStep(0);
    setHeaderLoading?.(true);
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
    const t = setTimeout(() => {
      setLoading(false);
      setHeaderLoading?.(false);
    }, 900);
    return () => clearTimeout(t);
  }, [id, setHeaderLoading]);

  if (!topic) {
    return (
      <div className="container topic-detail">
        <button className="back-link" onClick={() => navigate(-1)}>← Back to ElectroLens</button>
        <div className="not-found glass">
          <h1>No verified explanation is available for this question yet.</h1>
          <p>The topic "{id}" wasn't found in the local knowledge base.</p>
          <Link to="/topics" className="btn btn-primary" style={{ marginTop: 20 }}>Browse All Topics</Link>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="container topic-detail">
        <LoadingAnimation message="Preparing visual explanation..." />
      </div>
    );
  }

  const category = CATEGORIES.find((c) => c.id === topic.category);
  const related = getRelatedTopics(topic, 4);

  return (
    <div className="container topic-detail fade-in">
      <button className="back-link" onClick={() => navigate(-1)}>← Back to ElectroLens</button>

      <div className="topic-detail__head">
        {category && <span className="eyebrow">{category.icon} {category.label}</span>}
        <h1>{topic.title}</h1>
        <p className="topic-detail__desc">{topic.shortDescription}</p>
      </div>

      <ResultSection icon="🔎" title="Visual Explanation">
        <ElectricalAnimation type={topic.animationType} activeStep={activeStep} />
        <p style={{ marginTop: 16 }}>{topic.explanation}</p>
      </ResultSection>

      <ResultSection icon="🪜" title="How does it work?">
        <ol className="step-list">
          {topic.steps.map((step, i) => (
            <li
              key={i}
              className={i === activeStep ? 'step-list__item step-list__item--active' : 'step-list__item'}
              onMouseEnter={() => setActiveStep(i)}
              onFocus={() => setActiveStep(i)}
              tabIndex={0}
            >
              <span className="step-list__num">{i + 1}</span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </ResultSection>

      {topic.realWorldExample && (
        <ResultSection icon="🌍" title="Real World Example">
          <p>{topic.realWorldExample}</p>
        </ResultSection>
      )}

      {topic.keyPoints && topic.keyPoints.length > 0 && (
        <ResultSection icon="✅" title="Key Takeaways">
          <ul className="key-points">
            {topic.keyPoints.map((k, i) => <li key={i}>{k}</li>)}
          </ul>
        </ResultSection>
      )}

      {topic.formula && (
        <ResultSection icon="🧮" title="Important Formula" tone="formula">
          {topic.formula}
        </ResultSection>
      )}

      {topic.didYouKnow && (
        <ResultSection icon="💡" title="Did You Know?" tone="fact">
          <p>{topic.didYouKnow}</p>
        </ResultSection>
      )}

      {topic.safetyNote && (
        <ResultSection icon="⚠️" title="Safety Note" tone="safety">
          <p>{topic.safetyNote}</p>
        </ResultSection>
      )}

      {related.length > 0 && (
        <div className="related-block">
          <h2 className="related-block__title">Related Topics</h2>
          <RelatedTopics topics={related} />
        </div>
      )}
    </div>
  );
}
