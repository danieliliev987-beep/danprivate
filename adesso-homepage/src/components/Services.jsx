import './Services.css'

const services = [
  {
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="20" fill="#e8eef8" stroke="none"/>
        <path d="M16 32l4-8 4 4 4-8 4 8" stroke="#1a3a6b" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="24" cy="18" r="4" stroke="#1a3a6b" strokeWidth="1.8"/>
        <path d="M30 12l3 3-3 3" stroke="#1a3a6b" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'SVILUPPO SOFTWARE AGILE',
    desc: 'Realizziamo applicazioni con tecnologie allo stato dell\'arte grazie a un approccio agile, per innovare in modo concreto e misurabile',
  },
  {
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="20" fill="#e8eef8" stroke="none"/>
        <rect x="14" y="14" width="20" height="14" rx="3" stroke="#1a3a6b" strokeWidth="1.8"/>
        <path d="M18 28v4M30 28v4M15 32h18" stroke="#1a3a6b" strokeWidth="1.8" strokeLinecap="round"/>
        <path d="M19 21h10M19 24h6" stroke="#1a3a6b" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title: 'MODERNIZZAZIONE APPLICAZIONI',
    desc: 'Ristrutturiamo l\'architettura applicativa verso paradigmi cloud native, per ottenere applicazioni più usabili, evolvibili e scalabili',
  },
  {
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="20" fill="#e8eef8" stroke="none"/>
        <circle cx="24" cy="20" r="5" stroke="#1a3a6b" strokeWidth="1.8"/>
        <path d="M14 34c0-5.523 4.477-10 10-10s10 4.477 10 10" stroke="#1a3a6b" strokeWidth="1.8" strokeLinecap="round"/>
        <path d="M32 16l2.5 2.5L32 21" stroke="#1a3a6b" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M34.5 18.5H38" stroke="#1a3a6b" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    ),
    title: 'SCALING AI',
    desc: 'Costruiamo applicazioni agentiche Enterprise, integrate nell\'architettura di dati, applicazioni e processi dell\'azienda, con un approccio agile e sicuro',
  },
  {
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="20" fill="#e8eef8" stroke="none"/>
        <rect x="13" y="16" width="22" height="16" rx="2" stroke="#1a3a6b" strokeWidth="1.8"/>
        <path d="M18 22l3 3-3 3" stroke="#1a3a6b" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M24 28h6" stroke="#1a3a6b" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    ),
    title: 'APPLICAZIONI LOW CODE',
    desc: 'Realizziamo e facilitiamo l\'adozione di applicazioni per agilizzare i processi collaborativi aziendali e aumentare la produttività',
  },
]

export default function CosaFacciamo() {
  return (
    <section className="cosa-facciamo" id="cosa-facciamo">
      <div className="cosa-facciamo__inner">
        {/* Left label */}
        <div className="cosa-facciamo__left">
          <div className="cosa-facciamo__circle">
            <p className="cosa-facciamo__eyebrow">COSA</p>
            <h2 className="cosa-facciamo__heading">FACCIAMO</h2>
          </div>
          <p className="cosa-facciamo__desc">
            Progettiamo, realizziamo e facilitiamo l'adozione di soluzioni digitali avendo come obiettivo comune la generazione di valore.
          </p>
        </div>

        {/* Right service tiles */}
        <div className="cosa-facciamo__grid">
          {services.map((s) => (
            <div className="service-tile" key={s.title}>
              <div className="service-tile__icon">{s.icon}</div>
              <h3 className="service-tile__title">{s.title}</h3>
              <p className="service-tile__desc">{s.desc}</p>
              <a href="#" className="service-tile__btn">SCOPRI »</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
