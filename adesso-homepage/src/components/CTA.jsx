import { useState } from 'react'
import './CTA.css'

export default function Contattaci() {
  const [form, setForm] = useState({
    nome: '',
    email: '',
    telefono: '',
    messaggio: '',
    privacyInfo: false,
    privacyConsent: false,
  })

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
  }

  return (
    <section className="contattaci" id="contact">
      <div className="contattaci__inner">
        {/* Left */}
        <div className="contattaci__left">
          <h2 className="contattaci__heading">CONTATTACI</h2>
          <p className="contattaci__subtext">
            compila il form<br />per entrare in contatto con<br />noi
          </p>
        </div>

        {/* Right - form */}
        <div className="contattaci__right">
          <form className="contattaci__form" onSubmit={handleSubmit}>
            <input
              type="text"
              name="nome"
              placeholder="Nome e Cognome"
              value={form.nome}
              onChange={handleChange}
              className="contattaci__input"
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              className="contattaci__input"
              required
            />
            <input
              type="tel"
              name="telefono"
              placeholder="Telefono (opzionale)"
              value={form.telefono}
              onChange={handleChange}
              className="contattaci__input"
            />
            <textarea
              name="messaggio"
              placeholder="Messaggio"
              value={form.messaggio}
              onChange={handleChange}
              className="contattaci__textarea"
              rows={4}
            />

            <div className="contattaci__checkboxes">
              <label className="contattaci__checkbox-label">
                <input
                  type="checkbox"
                  name="privacyInfo"
                  checked={form.privacyInfo}
                  onChange={handleChange}
                />
                <span>Ho letto l'informativa privacy</span>
              </label>
              <label className="contattaci__checkbox-label">
                <input
                  type="checkbox"
                  name="privacyConsent"
                  checked={form.privacyConsent}
                  onChange={handleChange}
                />
                <span>
                  Presto il consenso al trattamento dei miei dati personali per l'iscrizione alla newsletter
                  e alla email di comunicazioni promozionali e commerciali o per proposte informative
                  alla acquisizione di prodotti e servizi
                </span>
              </label>
            </div>

            <div className="contattaci__submit-row">
              <button type="submit" className="contattaci__submit">
                INVIA
              </button>
            </div>
          </form>
          <div className="contattaci__form-version">form version: 1.0.0</div>
        </div>
      </div>
    </section>
  )
}
