import './About.css'

const values = [
  {
    icon: '🎯',
    title: 'Value Generation',
    desc: 'Every project is measured by the concrete value it creates for the business.',
  },
  {
    icon: '🔍',
    title: 'Quality & Transparency',
    desc: 'We maintain honest, open communication and deliver with precision.',
  },
  {
    icon: '⚡',
    title: 'Agile Approach',
    desc: 'OKR methodology and agile practices keep teams aligned and adaptive.',
  },
  {
    icon: '🤝',
    title: 'Long-term Partnership',
    desc: 'We build trusting relationships that last beyond the project delivery.',
  },
]

export default function About() {
  return (
    <section className="about section--gray section" id="company">
      <div className="container">
        <div className="about__grid">
          {/* Left content */}
          <div className="about__content">
            <p className="section-label">Who we are</p>
            <h2 className="section-title">
              The Agile Digital Factory<br />
              for Italian enterprises
            </h2>
            <p className="about__desc">
              adesso.it was born from the integration of WebScience into the adesso Group
              in January 2024. WebScience was founded in 2000 as a spin-off of the EBLab
              Research Centre at Politecnico di Milano Innovation, based on the experience
              of Politecnico di Milano professors and professionals.
            </p>
            <p className="about__desc">
              Today, adesso.it aims to become the leading Agile Digital Factory in Italy,
              providing cutting-edge software solutions that create immediate value for
              large companies facing complex digital challenges.
            </p>

            <div className="about__offices">
              <div className="about__office">
                <div className="about__office-dot" />
                <div>
                  <div className="about__office-city">Milan</div>
                  <div className="about__office-addr">Headquarters</div>
                </div>
              </div>
              <div className="about__office">
                <div className="about__office-dot" />
                <div>
                  <div className="about__office-city">Lecce</div>
                  <div className="about__office-addr">Development Hub</div>
                </div>
              </div>
              <div className="about__office">
                <div className="about__office-dot" />
                <div>
                  <div className="about__office-city">Sofia</div>
                  <div className="about__office-addr">Engineering Office</div>
                </div>
              </div>
            </div>

            <div className="about__actions">
              <a href="#" className="btn btn--primary">
                Discover our story
              </a>
              <a href="#careers" className="btn btn--outline-red">
                Join the team
              </a>
            </div>
          </div>

          {/* Right values */}
          <div className="about__values">
            {values.map((v) => (
              <div className="value-card" key={v.title}>
                <span className="value-card__icon">{v.icon}</span>
                <div>
                  <h4 className="value-card__title">{v.title}</h4>
                  <p className="value-card__desc">{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
