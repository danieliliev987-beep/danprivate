import './CaseStudies.css'

const cases = [
  {
    client: 'Banca Mediolanum',
    sector: 'Banking',
    title: 'Contact center evolution for superior customer service',
    desc: 'We helped Banca Mediolanum make customer service a key element of the service model, building tools that help contact center employees manage a continuous and important flow of information efficiently.',
    tags: ['Custom Development', 'Financial Services', 'UX Design'],
    color: '#003087',
  },
  {
    client: 'Tinaba',
    sector: 'Fintech',
    title: 'Microservices architecture for a scalable fintech platform',
    desc: 'We designed a new microservices architecture and progressively migrated back-end services, leading to significant improvements in performance, scalability, robustness, and security of the platform.',
    tags: ['Cloud Native', 'Microservices', 'Application Modernization'],
    color: '#6d28d9',
  },
  {
    client: 'Enterprise Client',
    sector: 'Insurance',
    title: 'Claims automation platform with AI-powered processing',
    desc: 'End-to-end digital transformation of the claims management process, reducing processing time by 60% and improving customer satisfaction through intelligent automation and self-service portals.',
    tags: ['Enterprise AI', 'Insurance', 'Process Automation'],
    color: '#0e7490',
  },
]

export default function CaseStudies() {
  return (
    <section className="section" id="casestudies">
      <div className="container">
        <div className="cases__header">
          <div>
            <p className="section-label">Portfolio</p>
            <h2 className="section-title">What we work on</h2>
          </div>
          <a href="#" className="btn btn--outline-red">
            View all case studies
          </a>
        </div>

        <div className="cases__grid">
          {cases.map((c) => (
            <div className="case-card" key={c.title}>
              <div className="case-card__header" style={{ '--accent': c.color }}>
                <span className="case-card__sector">{c.sector}</span>
                <div className="case-card__logo">
                  <span>{c.client[0]}</span>
                </div>
              </div>
              <div className="case-card__body">
                <div className="case-card__client">{c.client}</div>
                <h3 className="case-card__title">{c.title}</h3>
                <p className="case-card__desc">{c.desc}</p>
                <div className="case-card__tags">
                  {c.tags.map((t) => (
                    <span className="case-card__tag" key={t}>{t}</span>
                  ))}
                </div>
                <a href="#" className="case-card__link">
                  Read case study
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M2 7h10M7.5 3.5L11 7l-3.5 3.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
