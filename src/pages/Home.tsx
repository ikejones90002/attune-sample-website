import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  return (
    <div className="home-page">
      <section className="hero">
        <h1 className="hero-title">
          Dating built for <span className="gradient-text">how you actually connect</span>
        </h1>
        <p className="hero-subtitle">
          An accessibility-first dating platform designed with and for Deaf/Hard-of-Hearing 
          and Blind/Low-Vision communities. Not retrofitted. Built right from day one.
        </p>
        <div className="cta-buttons">
          <Link to="/waitlist" className="cta-primary">
            Join the Waitlist
          </Link>
          <Link to="/features" className="cta-secondary">
            Explore Features
          </Link>
          <a href={`${import.meta.env.BASE_URL}prototype.html`} className="cta-secondary">
            Try the Interactive Prototype
          </a>
        </div>
      </section>
      <section className="features-preview">
        <article className="feature-card">
          <div className="feature-icon" aria-hidden="true">🤝</div>
          <h3>Accessibility First</h3>
          <p>
            Built from the ground up with screen readers, high contrast, 
            and keyboard navigation in mind—not retrofitted.
          </p>
        </article>
        <article className="feature-card">
          <div className="feature-icon" aria-hidden="true">💬</div>
          <h3>Multi-Modal Communication</h3>
          <p>
            Express yourself through video, audio, text, and sign language. 
            Connect the way that works for you.
          </p>
        </article>
        <article className="feature-card">
          <div className="feature-icon" aria-hidden="true">🎯</div>
          <h3>Authentic Connections</h3>
          <p>
            Match with people who understand your communication style 
            and share your values.
          </p>
        </article>
      </section>
      <section className="value-prop">
        <h2>Why Attune?</h2>
        <div className="value-grid">
          <div className="value-item">
            <h3>Screen-reader native UI</h3>
            <p>Every component built with VoiceOver and TalkBack from day one</p>
          </div>
          <div className="value-item">
            <h3>Captioned video profiles</h3>
            <p>Captioned video is core to the design — live captions are on the MVP roadmap, not an afterthought</p>
          </div>
          <div className="value-item">
            <h3>Sign language support</h3>
            <p>ASL, BSL, and other sign languages welcomed and supported</p>
          </div>
          <div className="value-item">
            <h3>Safety-first approach</h3>
            <p>Safety designed in from the start — reporting and blocking in the prototype; ID verification and moderation on the MVP roadmap</p>
          </div>
        </div>
      </section>
      <section className="cta-section">
        <h2>Ready to connect authentically?</h2>
        <p>Join our community and help shape the future of accessible dating.</p>
        <Link to="/waitlist" className="cta-primary">
          Get Early Access
        </Link>
      </section>
    </div>
  );
}

export default Home;
