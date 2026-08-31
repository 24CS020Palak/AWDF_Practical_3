import { Link } from "react-router-dom";

function Header({ name }) {
  return (
    <header className="hero-section">
      <div className="hero-content">
        <span className="hero-badge">WELCOME TO MY PORTFOLIO</span>
        <h1 className="hero-title">
          Hello, I'm <span className="highlight-text">{name}</span>
        </h1>
        <h2 className="hero-subtitle">Computer Engineering Student</h2>
        <p className="hero-description">
          I am interested in programming, web development and learning new technologies.
          This project demonstrates asynchronous REST API data fetching with React hooks.
        </p>
        <div className="hero-actions">
          <Link to="/projects" className="btn btn-primary">
            View GitHub Projects
          </Link>
          <Link to="/contact" className="btn btn-secondary">
            Contact Me
          </Link>
        </div>
      </div>
    </header>
  );
}

export default Header;
