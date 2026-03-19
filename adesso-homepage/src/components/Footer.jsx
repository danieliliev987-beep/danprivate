import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        {/* Top row */}
        <div className="footer__top">
          {/* Sede legale */}
          <div className="footer__col">
            <h4 className="footer__col-title">Sede legale</h4>
            <address className="footer__address">
              Viale Edoardo<br />
              Jenner 31,<br />
              20159 MILANO<br />
              (MI)
            </address>
          </div>

          {/* Contattaci */}
          <div className="footer__col">
            <h4 className="footer__col-title">Contattaci</h4>
            <ul className="footer__list">
              <li><a href="mailto:info@adesso.it" className="footer__link">info@adesso.it</a></li>
              <li><a href="tel:+390269771" className="footer__link">+39 02 69771.1</a></li>
            </ul>
          </div>

          {/* Altri materiali utili */}
          <div className="footer__col">
            <h4 className="footer__col-title">Altri materiali utili</h4>
            <ul className="footer__list">
              <li><a href="#" className="footer__link">Privacy</a></li>
              <li><a href="#" className="footer__link">Informativa Cookies</a></li>
              <li><a href="#" className="footer__link">Qualità - Certificato ISO 9001:2015</a></li>
              <li><a href="#" className="footer__link">DPO ex art. 37 GDPR</a></li>
            </ul>
          </div>

          {/* Policy links */}
          <div className="footer__col">
            <ul className="footer__list footer__list--policy">
              <li><a href="#" className="footer__link">Politica Qualità</a></li>
              <li><a href="#" className="footer__link">Codice Etico</a></li>
              <li><a href="#" className="footer__link">Modello</a></li>
              <li><a href="#" className="footer__link">EX.D.LGS.231</a></li>
              <li><a href="#" className="footer__link">Whistleblowing</a></li>
            </ul>
          </div>

          {/* Social */}
          <div className="footer__col footer__col--social">
            <h4 className="footer__col-title">Social</h4>
            <div className="footer__social">
              <a
                href="https://www.linkedin.com/company/adesso-it"
                target="_blank"
                rel="noreferrer"
                className="footer__social-btn"
                aria-label="LinkedIn"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/>
                  <circle cx="4" cy="4" r="2"/>
                </svg>
              </a>
              <a
                href="https://www.facebook.com/adesso.italy/"
                target="_blank"
                rel="noreferrer"
                className="footer__social-btn"
                aria-label="Facebook"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="footer__bottom">
          <p className="footer__copyright">
            ©Copyright 2000-2025 ADESSO ITALY S.R.L.; a socio unico - Società soggetta a direzione e
            coordinamento di adesso SE, ai sensi dell'art. 2497 bis Codice Civile - PEC
            adessoit@legalmail.it - Numero REA: MI- 1629029 - Codice fiscale, Partita IVA e N. Iscrizione
            al Registro Imprese di Milano: 13381760151 - Codice Univoco SDI: 0000000 - Capitale Sociale:
            € 104.331,29 i.v.
          </p>
        </div>
      </div>
    </footer>
  )
}
