import './CTA.css'

export default function CTA() {
  return (
    <section className="cta-section" id="contact">
      <div className="container">
        <div className="cta-inner">
          <div className="cta-content">
            <p className="section-label">Get in touch</p>
            <h2 className="cta-title">
              Ready to transform your<br />core business processes?
            </h2>
            <p className="cta-desc">
              Tell us about your challenge. Our team of experts will help you
              identify the right approach and build a solution that creates
              real, measurable value for your organisation.
            </p>
            <div className="cta-actions">
              <a href="mailto:info@adesso.it" className="btn btn--primary">
                Contact us
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
              <a href="#careers" className="btn btn--outline-white">
                Work with us
              </a>
            </div>
          </div>

          <div className="cta-offices">
            <div className="cta-office">
              <div className="cta-office__label">Headquarters</div>
              <div className="cta-office__city">Milan, Italy</div>
              <div className="cta-office__detail">Via della Moscova 3</div>
            </div>
            <div className="cta-divider" />
            <div className="cta-office">
              <div className="cta-office__label">Development Hub</div>
              <div className="cta-office__city">Lecce, Italy</div>
              <div className="cta-office__detail">Puglia Region</div>
            </div>
            <div className="cta-divider" />
            <div className="cta-office">
              <div className="cta-office__label">Engineering</div>
              <div className="cta-office__city">Sofia, Bulgaria</div>
              <div className="cta-office__detail">adesso Group office</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
