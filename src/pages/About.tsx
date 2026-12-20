import './About.css';

function About() {
  return (
    <div className="about-page">
      <header className="page-header">
        <h1>About Attune</h1>
        <p className="page-subtitle">
          Accessibility-first, not accessibility-retrofitted.
        </p>
      </header>

      <section className="about-content">
        <div className="about-section">
          <h3>Our Mission</h3>
          <p>
            Attune exists to create authentic connections for people who've been underserved 
            by mainstream dating apps. We're building a platform where accessibility isn't 
            a checkbox or an afterthought—it's the foundation.
          </p>
          <p>
            Dating apps have historically treated accessibility as a retrofit: features added 
            after the core product is built, often incomplete and frustrating to use. We're 
            taking a different approach. Every feature, every interaction, every line of code 
            is built with our community's needs at the center.
          </p>
        </div>

        <div className="about-section">
          <h3>Who We Serve</h3>
          <p>
            Attune is designed for Deaf and Hard-of-Hearing individuals, as well as Blind and 
            Low-Vision users. We're starting with these communities because they have the most 
            specific accessibility needs that existing dating apps consistently fail to meet.
          </p>
          <p>
            But our vision extends beyond. We're building an extensible platform that can 
            eventually serve anyone who benefits from thoughtful, accessibility-first design.
          </p>
        </div>

        <div className="about-section">
          <h3>What Makes Us Different</h3>
          <div className="differentiator-grid">
            <div className="differentiator">
              <h4>Screen-Reader Native</h4>
              <p>
                Built with VoiceOver and TalkBack from day one. Every component has proper 
                ARIA labels, semantic HTML, and keyboard navigation before it ships.
              </p>
            </div>
            <div className="differentiator">
              <h4>Captioned Video First</h4>
              <p>
                Captioned video is core infrastructure in the design, with
                real-time captioning planned for the MVP — not an optional add-on.
              </p>
            </div>
            <div className="differentiator">
              <h4>Sign Language Inclusive</h4>
              <p>
                ASL, BSL, and other sign languages are welcome and supported. High frame-rate 
                video is core; interpreter-service integration and sign recognition research 
                are on the roadmap.
              </p>
            </div>
            <div className="differentiator">
              <h4>Safety First</h4>
              <p>
                Reporting and blocking are in the prototype today; ID verification and dedicated
                moderation are MVP requirements, not later bolt-ons — our community faces elevated
                harassment risks, and we take that seriously.
              </p>
            </div>
          </div>
        </div>

        <div className="about-section">
          <h3>Our Principles</h3>
          <ul className="principles-list">
            <li>
              <strong>Accessibility is the default aesthetic.</strong> High contrast, clear 
              typography, and proper focus indicators aren't optional—they're the foundation 
              of our design system.
            </li>
            <li>
              <strong>Community-driven development.</strong> Every feature is tested with 
              assistive technology before it ships, and the acceptance bar is set by the lived 
              requirements of Deaf and blind users — especially around sign language and 
              cultural sensitivity.
            </li>
            <li>
              <strong>Don't build what already exists.</strong> Partner with existing services 
              (interpreting, speech-to-text, ID verification) rather than reinventing the wheel.
            </li>
            <li>
              <strong>Real differentiation.</strong> We're not competing with Dateability, 
              Special Bridge, or Dottie by doing the same thing slightly better. We're solving 
              problems they haven't addressed.
            </li>
          </ul>
        </div>

        <div className="about-section">
          <h3>Competitors & Positioning</h3>
          <p>
            Existing disability-focused dating apps (Dateability, Special Bridge, Dating4Disabled, 
            Udolly, Dottie) serve broad audiences but don't go deep on specific accessibility needs:
          </p>
          <ul className="competitor-list">
            <li>
              <strong>No screen-reader-native UI</strong> — most are barely usable with VoiceOver/TalkBack
            </li>
            <li>
              <strong>No captioned video infrastructure</strong> — video profiles exist but aren't accessible
            </li>
            <li>
              <strong>No sign language support</strong> — ASL/BSL users are an afterthought
            </li>
            <li>
              <strong>Generic safety features</strong> — don't account for elevated harassment risk
            </li>
          </ul>
          <p>
            Attune fills this gap. It is built <em>for</em> these communities from the first 
            line of code — not adapted to them afterward.
          </p>
        </div>

        <div className="about-section">
          <h3>Where Attune Started</h3>
          <p>
            Attune originated with Andrew Soimis, who first conceived the idea at Persevere. 
            It is now being designed and built by Isaac Jones and 103 Software Solutions LLC, 
            carrying the original idea forward as a working, accessibility-first prototype.
          </p>
        </div>

        <div className="about-section">
          <h3>Project Status</h3>
          <p>
            Attune is a working prototype, and this site is its public demo: every screen is 
            functional, and all profiles and sample data are fictional. You can run the 
            interactive prototype itself — the same build reviewers are invited to explore — 
            from the Prototype link in the navigation.
          </p>
          <p>
            The prototype has been through a full accessibility audit, with every finding 
            resolved, and the work continues: most recently, a WCAG contrast pass across the 
            site's calls to action and form fields. In December 2026, a Letter of Inquiry for 
            Attune was submitted to the Mozilla Fellowship program.
          </p>
        </div>

        <div className="about-section cta">
          <h3>Want to Learn More?</h3>
          <p>
            We're in active development and would love to hear from potential users, advisors, 
            and partners. Reach out to help shape the future of accessible dating.
          </p>
          <a className="cta-primary" href="mailto:103softwaresolutionsllc@gmail.com">Get in Touch</a>
        </div>
      </section>
    </div>
  );
}

export default About;
