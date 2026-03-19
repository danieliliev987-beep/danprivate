import './About.css'

export default function ChiSiamo() {
  return (
    <section className="chi-siamo" id="chi-siamo">
      <div className="chi-siamo__inner">
        {/* Left dark panel */}
        <div className="chi-siamo__left">
          <div className="chi-siamo__circle">
            <p className="chi-siamo__eyebrow">CHI</p>
            <h2 className="chi-siamo__heading">SIAMO</h2>
          </div>
          <p className="chi-siamo__desc">
            adesso.it siamo il partner ideale per affrontare le sfide più innovative della trasformazione digitale.
          </p>
        </div>

        {/* Right image area */}
        <div className="chi-siamo__right">
          {/* Placeholder image - blue-toned office/meeting scene */}
          <div className="chi-siamo__image" aria-label="Ufficio adesso.it">
            <div className="chi-siamo__image-placeholder">
              <svg width="80" height="80" viewBox="0 0 80 80" fill="none" opacity="0.3">
                <rect x="10" y="30" width="60" height="35" rx="4" stroke="white" strokeWidth="2"/>
                <circle cx="25" cy="20" r="8" stroke="white" strokeWidth="2"/>
                <circle cx="40" cy="18" r="8" stroke="white" strokeWidth="2"/>
                <circle cx="55" cy="20" r="8" stroke="white" strokeWidth="2"/>
                <path d="M10 50h60" stroke="white" strokeWidth="1" strokeDasharray="4 3"/>
              </svg>
              <span>Digital Factory Milano</span>
            </div>

            {/* Great Place to Work badge */}
            <div className="chi-siamo__badge">
              <div className="chi-siamo__badge-top">
                <span className="chi-siamo__badge-great">Great</span>
                <span className="chi-siamo__badge-place">Place</span>
                <span className="chi-siamo__badge-to">to</span>
              </div>
              <div className="chi-siamo__badge-work">Work.</div>
              <div className="chi-siamo__badge-cert">Certified</div>
              <div className="chi-siamo__badge-period">NOV 2024-NOV 2025</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
