import './Hero.css'

export default function Hero() {
  return (
    <section className="hero">
      {/* Background pattern */}
      <div className="hero__bg">
        <div className="hero__bg-grid" />
        <div className="hero__bg-glow" />
      </div>

      <div className="container hero__inner">
        <div className="hero__content">
          <div className="hero__badge">
            <span className="hero__badge-dot" />
            Agile Digital Factory
          </div>

          <h1 className="hero__title">
            We design, build and<br />
            <span className="hero__title-accent">deliver digital solutions</span><br />
            that create real value.
          </h1>

          <p className="hero__desc">
            adesso.it is the Italian Agile Digital Factory of the adesso Group.
            We develop custom software applications, modernize legacy systems
            and migrate to the cloud — with a concrete and measurable approach.
          </p>

          <div className="hero__actions">
            <a href="#services" className="btn btn--primary">
              Discover our services
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <a href="#casestudies" className="btn btn--outline-white">
              Case Studies
            </a>
          </div>

          {/* Trust bar */}
          <div className="hero__trust">
            <span className="hero__trust-item">
              <strong>120+</strong> Professionals
            </span>
            <span className="hero__trust-sep" />
            <span className="hero__trust-item">
              <strong>3</strong> Offices
            </span>
            <span className="hero__trust-sep" />
            <span className="hero__trust-item">
              Part of <strong>adesso Group</strong>
            </span>
            <span className="hero__trust-sep" />
            <span className="hero__trust-item">
              <strong>€1.14B</strong> Group Revenue
            </span>
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__card hero__card--1">
            <div className="hero__card-icon">
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                <rect width="28" height="28" rx="8" fill="rgba(226,0,26,0.12)"/>
                <path d="M8 14h12M14 8l6 6-6 6" stroke="#e2001a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div>
              <div className="hero__card-title">Custom Dev</div>
              <div className="hero__card-sub">State-of-the-art technologies</div>
            </div>
          </div>

          <div className="hero__card hero__card--2">
            <div className="hero__card-icon">
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                <rect width="28" height="28" rx="8" fill="rgba(226,0,26,0.12)"/>
                <path d="M7 14c0-3.866 3.134-7 7-7s7 3.134 7 7-3.134 7-7 7-7-3.134-7-7z" stroke="#e2001a" strokeWidth="2"/>
                <path d="M14 10v4l3 3" stroke="#e2001a" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </div>
            <div>
              <div className="hero__card-title">Cloud Native</div>
              <div className="hero__card-sub">Modernization & migration</div>
            </div>
          </div>

          <div className="hero__card hero__card--3">
            <div className="hero__card-icon">
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                <rect width="28" height="28" rx="8" fill="rgba(226,0,26,0.12)"/>
                <circle cx="14" cy="11" r="3" stroke="#e2001a" strokeWidth="2"/>
                <path d="M8 21c0-3.314 2.686-6 6-6s6 2.686 6 6" stroke="#e2001a" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </div>
            <div>
              <div className="hero__card-title">Agentic AI</div>
              <div className="hero__card-sub">Enterprise AI integration</div>
            </div>
          </div>

          {/* Code snippet decoration */}
          <div className="hero__code">
            <div className="hero__code-bar">
              <span /><span /><span />
            </div>
            <pre className="hero__code-content">{`const solution = await adesso.build({
  approach: "agile",
  focus: "value",
  tech: "state-of-the-art"
});`}</pre>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a href="#services" className="hero__scroll">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M10 4v12M4 10l6 6 6-6" stroke="rgba(255,255,255,0.6)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </a>
    </section>
  )
}
