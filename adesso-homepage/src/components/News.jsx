import './News.css'

const featuredItems = [
  {
    tag: 'PR',
    tagColor: 'tag--pr',
    date: '05/03/2026',
    title: 'COSTRUIRE IL FUTURO DIGITALE DELL\'EUROPA',
    image: 'img--pr',
    sponsor: true,
  },
  {
    tag: 'EVENTI',
    tagColor: 'tag--eventi',
    date: '03/03/2026',
    title: 'CIO LEADERS SUMMIT 2026',
    image: 'img--event1',
    sponsor: false,
  },
  {
    tag: 'EVENTI',
    tagColor: 'tag--eventi',
    date: '03/03/2026',
    title: 'BAMÜTRÖ 2026',
    image: 'img--event2',
    sponsor: false,
  },
]

const secondRowItems = [
  {
    tag: 'CAREER STORY',
    tagColor: 'tag--career',
    date: '24/02/2026',
    title: 'CAREER STORY – ALESSANDRO ZITO, PROJECT LEADER',
    image: 'img--career',
  },
  {
    tag: 'APPROFONDIMENTI',
    tagColor: 'tag--approfondimenti',
    date: '18/02/2026',
    title: 'AI E SVILUPPO SOFTWARE: LO SPECCHIO DELLA MATURITÀ ORGANIZZATIVA',
    image: 'img--approfondimenti',
  },
  {
    tag: 'NEWS',
    tagColor: 'tag--news',
    date: '05/02/2026',
    title: 'ADESSO.IT È SOCIO SOSTENITORE DI AUSED PER IL 2026',
    image: 'img--news',
  },
  {
    tag: 'WHITEPAPER',
    tagColor: 'tag--whitepaper',
    date: '02/12/2025',
    title: 'WHITEPAPER MODERNIZZAZIONE APPLICATIVA',
    desc: 'Un\'analisi per modernizzare sistemi',
    image: 'img--whitepaper',
  },
]

export default function SuCosaLavoriamo() {
  return (
    <section className="su-cosa-lavoriamo" id="su-cosa-lavoriamo">
      <div className="su-cosa-lavoriamo__inner">
        {/* Left label */}
        <div className="su-cosa-lavoriamo__left">
          <div className="su-cosa-lavoriamo__circle">
            <p className="su-cosa-lavoriamo__eyebrow">SU COSA</p>
            <h2 className="su-cosa-lavoriamo__heading">LAVORIAMO</h2>
          </div>
          <p className="su-cosa-lavoriamo__desc">
            Le storie di successo dei nostri clienti, l'evoluzione dei nostri servizi, le novità aziendali
          </p>
        </div>

        {/* Right content */}
        <div className="su-cosa-lavoriamo__content">
          {/* Row 1 - featured cards with images */}
          <div className="news-row news-row--featured">
            {featuredItems.map((item) => (
              <div className="news-card-featured" key={item.title}>
                <div className={`news-card-featured__img ${item.image}`}>
                  {item.sponsor && (
                    <span className="news-card-featured__sponsor">SPONSOR</span>
                  )}
                  <span className={`news-card-featured__tag ${item.tagColor}`}>{item.tag}</span>
                </div>
                <div className="news-card-featured__body">
                  <h3 className="news-card-featured__title">{item.title}</h3>
                  <div className="news-card-featured__footer">
                    <span className="news-card__date">{item.date}</span>
                    <a href="#" className="news-card__scopri">SCOPRI</a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Row 2 - smaller content cards */}
          <div className="news-row news-row--secondary">
            {secondRowItems.map((item) => (
              <div className="news-card-secondary" key={item.title}>
                <div className={`news-card-secondary__img ${item.image}`}>
                  <span className={`news-card-featured__tag ${item.tagColor}`}>{item.tag}</span>
                </div>
                <div className="news-card-secondary__body">
                  <h3 className="news-card-secondary__title">{item.title}</h3>
                  {item.desc && <p className="news-card-secondary__desc">{item.desc}</p>}
                  <div className="news-card-featured__footer">
                    <span className="news-card__date">{item.date}</span>
                    <a href="#" className="news-card__scopri">SCOPRI</a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Vedi tutti button */}
          <div className="su-cosa-lavoriamo__vedi-tutti">
            <a href="#" className="btn-vedi-tutti">VEDI TUTTI »</a>
          </div>
        </div>
      </div>
    </section>
  )
}
