import './Services.css'

const services = [
  {
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
        <rect width="40" height="40" rx="10" fill="#fef2f2"/>
        <path d="M12 28l4-8 4 4 4-10 4 14" stroke="#e2001a" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    tag: 'Development',
    title: 'Custom Application Development',
    desc: 'We build applications with state-of-the-art technologies through an agile approach to innovate in a concrete and measurable way, focusing on value generation and quality design.',
    points: ['Microservices & API design', 'Front-end & Back-end development', 'Agile & DevOps practices', 'Quality assurance & testing'],
    link: '#services',
  },
  {
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
        <rect width="40" height="40" rx="10" fill="#fef2f2"/>
        <path d="M10 26c0-5.523 4.477-10 10-10s10 4.477 10 10" stroke="#e2001a" strokeWidth="2.2" strokeLinecap="round"/>
        <path d="M20 16v-4M16 14l4-4 4 4" stroke="#e2001a" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="20" cy="26" r="3" fill="#e2001a" opacity="0.3"/>
      </svg>
    ),
    tag: 'Cloud',
    title: 'Cloud Native & Application Modernization',
    desc: 'We restructure application architecture towards cloud native to achieve more usable, scalable and maintainable applications, minimising risk throughout the migration journey.',
    points: ['Cloud architecture design', 'Legacy modernization', 'Kubernetes & container-based apps', 'Multi-cloud & hybrid strategies'],
    link: '#services',
  },
  {
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
        <rect width="40" height="40" rx="10" fill="#fef2f2"/>
        <circle cx="20" cy="16" r="5" stroke="#e2001a" strokeWidth="2.2"/>
        <path d="M12 32c0-4.418 3.582-8 8-8s8 3.582 8 8" stroke="#e2001a" strokeWidth="2.2" strokeLinecap="round"/>
        <path d="M28 12l2 2-2 2" stroke="#e2001a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    tag: 'Artificial Intelligence',
    title: 'Enterprise Agentic Applications',
    desc: 'We build enterprise agentic applications integrated into your data architecture, applications and processes, with an agile and secure approach to harness the power of AI.',
    points: ['AI agents & automation', 'LLM integration & fine-tuning', 'Data architecture design', 'Responsible & secure AI'],
    link: '#services',
  },
  {
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
        <rect width="40" height="40" rx="10" fill="#fef2f2"/>
        <rect x="10" y="14" width="20" height="14" rx="3" stroke="#e2001a" strokeWidth="2.2"/>
        <path d="M15 14v-3a5 5 0 0110 0v3" stroke="#e2001a" strokeWidth="2.2" strokeLinecap="round"/>
        <circle cx="20" cy="21" r="2" fill="#e2001a"/>
      </svg>
    ),
    tag: 'Consulting',
    title: 'Digital Consulting & Strategy',
    desc: 'We implement and facilitate the adoption of digital solutions to streamline collaborative business processes, increase productivity and address complex innovation challenges.',
    points: ['Digital transformation roadmap', 'Technology assessment', 'Agile coaching & OKR', 'Change management'],
    link: '#services',
  },
]

export default function Services() {
  return (
    <section className="section" id="services">
      <div className="container">
        <div className="services__header">
          <div>
            <p className="section-label">What we do</p>
            <h2 className="section-title">Our services</h2>
          </div>
          <p className="section-desc">
            We optimise the core business processes of companies by providing
            consulting services and developing individual software and industry solutions.
          </p>
        </div>

        <div className="services__grid">
          {services.map((s) => (
            <div className="service-card" key={s.title}>
              <div className="service-card__icon">{s.icon}</div>
              <span className="service-card__tag">{s.tag}</span>
              <h3 className="service-card__title">{s.title}</h3>
              <p className="service-card__desc">{s.desc}</p>
              <ul className="service-card__points">
                {s.points.map((p) => (
                  <li key={p}>
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path d="M2 7l3.5 3.5L12 3" stroke="#e2001a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    {p}
                  </li>
                ))}
              </ul>
              <a href={s.link} className="service-card__link btn btn--ghost">
                Learn more
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
