import './News.css'

const news = [
  {
    date: 'March 2024',
    category: 'Company',
    title: 'WebScience officially becomes adesso.it: a new chapter in the Italian market',
    desc: 'The completion of the integration process marks the adoption of the adesso brand, signaling the Italian debut of one of Europe\'s leading IT service providers.',
    link: '#',
  },
  {
    date: 'February 2024',
    category: 'Partnership',
    title: 'Inter and adesso.it: shared values between two organizations',
    desc: 'adesso.it and FC Internazionale Milano announce a communication partnership built on shared values of innovation, teamwork and excellence.',
    link: '#',
  },
  {
    date: 'January 2024',
    category: 'Group News',
    title: 'adesso Group reaches 10,000 employees worldwide',
    desc: 'A major milestone for the adesso Group, now exceeding 10,000 professionals across 15 countries, confirming its position as a leading European IT service provider.',
    link: '#',
  },
  {
    date: 'December 2023',
    category: 'Financial',
    title: 'adesso Group reports record revenue of €1.14B in FY2023',
    desc: 'The adesso Group increases sales by 26 per cent to a record EUR 1.14 billion in financial year 2023, with further growth expected for 2024.',
    link: '#',
  },
]

export default function News() {
  return (
    <section className="section" id="news">
      <div className="container">
        <div className="news__header">
          <div>
            <p className="section-label">Updates</p>
            <h2 className="section-title">Latest news</h2>
          </div>
          <a href="#" className="btn btn--outline-red">
            All news
          </a>
        </div>

        <div className="news__grid">
          {news.map((n) => (
            <a href={n.link} className="news-card" key={n.title}>
              <div className="news-card__meta">
                <span className="news-card__category">{n.category}</span>
                <span className="news-card__date">{n.date}</span>
              </div>
              <h3 className="news-card__title">{n.title}</h3>
              <p className="news-card__desc">{n.desc}</p>
              <span className="news-card__cta">
                Read more
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M2 7h10M7.5 3.5L11 7l-3.5 3.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
