export default function Footer() {
  return (
    <footer className="bg-[#002B5C] text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Sede Legale */}
          <div>
            <h4 className="text-white text-xs font-bold uppercase tracking-wider mb-3 border-b border-white/20 pb-2">
              Sede legale
            </h4>
            <address className="not-italic text-white/70 text-xs leading-relaxed">
              Viale Edoardo<br />
              Jenner 51,<br />
              20159 MILANO<br />
              (MI)
            </address>
          </div>

          {/* Contattaci */}
          <div>
            <h4 className="text-white text-xs font-bold uppercase tracking-wider mb-3 border-b border-white/20 pb-2">
              Contattaci
            </h4>
            <ul className="text-white/70 text-xs space-y-1.5 leading-relaxed">
              <li>
                <a href="mailto:info@adesso.it" className="hover:text-white transition-colors">
                  info@adesso.it
                </a>
              </li>
              <li>
                <a href="tel:+390249771" className="hover:text-white transition-colors">
                  +39 02 49771.1
                </a>
              </li>
              <li className="text-[10px]">
                adessoltaly@legalmail.it - Numero REA: MI 1628029
              </li>
            </ul>
          </div>

          {/* Altri materiali utili */}
          <div>
            <h4 className="text-white text-xs font-bold uppercase tracking-wider mb-3 border-b border-white/20 pb-2">
              Altri materiali utili
            </h4>
            <ul className="text-white/70 text-xs space-y-1.5">
              <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Informative Cookies</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Qualità - Certificato ISO 9001:2015</a></li>
              <li><a href="#" className="hover:text-white transition-colors">DPO ex art. 37 GDPR</a></li>
            </ul>
          </div>

          {/* Policy Links */}
          <div>
            <h4 className="text-white text-xs font-bold uppercase tracking-wider mb-3 border-b border-white/20 pb-2">
              &nbsp;
            </h4>
            <ul className="text-white/70 text-xs space-y-1.5">
              <li><a href="#" className="hover:text-white transition-colors">Politica Qualità</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Codice Etico</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Modello</a></li>
              <li><a href="#" className="hover:text-white transition-colors">EX D.LGS. 231</a></li>
              <li><a href="#" className="hover:text-white transition-colors">8001:2015</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Whistleblowing</a></li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-white text-xs font-bold uppercase tracking-wider mb-3 border-b border-white/20 pb-2">
              Social
            </h4>
            <div className="flex gap-3">
              {/* LinkedIn */}
              <a
                href="#"
                aria-label="LinkedIn"
                className="w-8 h-8 bg-[#0A66C2] flex items-center justify-center rounded-sm hover:bg-blue-600 transition-colors"
              >
                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
              {/* Facebook */}
              <a
                href="#"
                aria-label="Facebook"
                className="w-8 h-8 bg-[#1877F2] flex items-center justify-center rounded-sm hover:bg-blue-700 transition-colors"
              >
                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 bg-[#001a3a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <p className="text-white/50 text-[10px] leading-relaxed">
            ©Copyright 2000-2025 ADESSO ITALY S.R.L. a socio unico - Società soggetta a direzione e coordinamento di adesso SE, ai sensi dell&apos;Art. 2497 bis Codice Civile - PEC: adessoltaly@legalmail.it - Numero REA: MI - 1628029 - Codice Fiscale, Partita IVA e N. Iscrizione al Registro Imprese di Milano: 13587760151 - Codice Univoco SDI: 0000000 - Capitale Sociale: € 104.331,19 =
          </p>
        </div>
      </div>
    </footer>
  );
}
