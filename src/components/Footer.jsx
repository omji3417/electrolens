import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="circuit-trace" aria-hidden="true"></div>
      <div className="container footer-inner">
        <div className="footer-brand">
          <div className="footer-brand__title">
            <span className="brand__mark">⚡</span> Electro<span className="gradient-text">Lens</span>
          </div>
          <p className="footer-tagline">Making Electrical Engineering Visual.</p>
        </div>

        <div className="footer-meta">
          <p>Built for Electrical Engineering Students ⚡</p>
          <p className="footer-credit">Created by <span>Omji Rajput</span></p>
        </div>

        <div className="footer-links">
          <Link to="/topics">Explore Topics</Link>
          <Link to="/">Home</Link>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} ElectroLens — 100% offline knowledge base, no external AI.</span>
      </div>
    </footer>
  );
}
