import './Footer.css'

const links = {
  Services: [
    'Custom Application Development',
    'Cloud Native & Modernization',
    'Enterprise Agentic Applications',
    'Digital Consulting',
  ],
  Industries: [
    'Banking & Financial Services',
    'Insurance',
    'Retail & Consumer Goods',
    'Public Administration',
    'Manufacturing',
    'Utilities & Energy',
  ],
  Company: [
    'About adesso.it',
    'Purpose & Values',
    'Work with us',
    'Press',
    'Contact',
  ],
  Group: [
    'adesso Group',
    'adesso DE',
    'Investor Relations',
    'Press releases',
  ],
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          {/* Brand */}
          <div className="footer__brand">
            <a href="#" className="footer__logo">
              <svg width="130" height="36" viewBox="0 0 130 36" fill="none">
                <text x="0" y="28" fontFamily="Inter, sans-serif" fontWeight="800" fontSize="30" fill="#e2001a">adesso</text>
                <text x="94" y="28" fontFamily="Inter, sans-serif" fontWeight="800" fontSize="16" fill="rgba(255,255,255,0.7)">.it</text>
              </svg>
            </a>
            <p className="footer__tagline">
              The Italian Agile Digital Factory of the adesso Group.
              We design, build and deliver digital solutions that create real value.
            </p>
            <div className="footer__social">
              <a href="https://www.linkedin.com/company/adesso-it" target="_blank" rel="noreferrer" className="footer__social-link" aria-label="LinkedIn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/>
                  <circle cx="4" cy="4" r="2"/>
                </svg>
              </a>
              <a href="https://www.facebook.com/adesso.italy/" target="_blank" rel="noreferrer" className="footer__social-link" aria-label="Facebook">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>
                </svg>
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="footer__social-link" aria-label="X / Twitter">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
            </div>

            <div className="footer__cert">
              <div className="footer__cert-badge">
                <span>🏆</span>
                <div>
                  <div className="footer__cert-title">adesso Group</div>
                  <div className="footer__cert-sub">Frankfurt Stock Exchange · €1.14B revenue</div>
                </div>
              </div>
            </div>
          </div>

          {/* Links */}
          <div className="footer__links">
            {Object.entries(links).map(([col, items]) => (
              <div className="footer__col" key={col}>
                <h4 className="footer__col-title">{col}</h4>
                <ul>
                  {items.map((item) => (
                    <li key={item}>
                      <a href="#" className="footer__link">{item}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="footer__bottom">
          <div className="footer__bottom-left">
            <span>© {new Date().getFullYear()} adesso.it S.r.l. All rights reserved.</span>
            <span className="footer__bottom-sep">·</span>
            <span>VAT: IT12345678901</span>
          </div>
          <div className="footer__bottom-right">
            <a href="#" className="footer__bottom-link">Privacy Policy</a>
            <a href="#" className="footer__bottom-link">Cookie Policy</a>
            <a href="#" className="footer__bottom-link">Legal Notice</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
