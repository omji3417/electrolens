import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="container" style={{ padding: '100px 24px', textAlign: 'center' }}>
      <span className="eyebrow">⚡ 404</span>
      <h1 style={{ fontSize: 32, marginTop: 10 }}>This page isn't wired up.</h1>
      <p style={{ color: 'var(--text-dim)', marginTop: 10 }}>
        Let's get you back to a circuit that actually works.
      </p>
      <Link to="/" className="btn btn-primary" style={{ marginTop: 24 }}>Back to ElectroLens</Link>
    </div>
  );
}
