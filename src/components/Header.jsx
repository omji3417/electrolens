import { Link, NavLink } from 'react-router-dom';
import './Header.css';

export default function Header({ loading = false }) {
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <div className={`badge ${loading ? 'badge--active' : ''}`}>
          <span className="badge__bolt">⚡</span>
          <span className="badge__text">ELECTRICAL ENGINEER BOYS</span>
        </div>

        <Link to="/" className="brand">
          <span className="brand__mark">⚡</span>
          <span className="brand__name">
            Electro<span className="gradient-text">Lens</span>
          </span>
        </Link>

        <nav className="site-nav">
          <NavLink to="/" end className={({isActive}) => isActive ? 'nav-link nav-link--active' : 'nav-link'}>
            Home
          </NavLink>
          <NavLink to="/topics" className={({isActive}) => isActive ? 'nav-link nav-link--active' : 'nav-link'}>
            Explore Topics
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
