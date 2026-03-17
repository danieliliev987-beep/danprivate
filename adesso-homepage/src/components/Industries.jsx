import './Industries.css'

const industries = [
  {
    icon: '🏦',
    title: 'Banking & Financial Services',
    desc: 'Digital solutions for retail banks, investment firms and fintech players.',
    growth: '+17%',
  },
  {
    icon: '🛡️',
    title: 'Insurance',
    desc: 'Platform modernization and claims automation for insurance companies.',
    growth: '+21%',
  },
  {
    icon: '🛒',
    title: 'Retail & Consumer Goods',
    desc: 'E-commerce platforms, supply chain digitalization and omnichannel solutions.',
    growth: '+61%',
  },
  {
    icon: '🏛️',
    title: 'Public Administration',
    desc: 'Digital services and process automation for government and public entities.',
    growth: '+22%',
  },
  {
    icon: '⚙️',
    title: 'Manufacturing',
    desc: 'Smart factory, Industry 4.0 integration and operational efficiency tools.',
    growth: '+18%',
  },
  {
    icon: '⚡',
    title: 'Utilities & Energy',
    desc: 'Customer portals, billing systems and grid management applications.',
    growth: '+74%',
  },
]

export default function Industries() {
  return (
    <section className="section section--gray" id="industries">
      <div className="container">
        <div className="industries__header">
          <p className="section-label">Sectors</p>
          <h2 className="section-title">Industries we serve</h2>
          <p className="section-desc">
            We bring deep sector expertise to every engagement. Practically all
            core industries in the adesso Group saw double-digit growth,
            reflecting the breadth and depth of our specialization.
          </p>
        </div>

        <div className="industries__grid">
          {industries.map((ind) => (
            <div className="industry-card" key={ind.title}>
              <div className="industry-card__top">
                <span className="industry-card__icon">{ind.icon}</span>
                <span className="industry-card__growth">{ind.growth} group growth</span>
              </div>
              <h3 className="industry-card__title">{ind.title}</h3>
              <p className="industry-card__desc">{ind.desc}</p>
              <a href="#" className="industry-card__link">
                Explore
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M2 7h10M7.5 3.5L11 7l-3.5 3.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
