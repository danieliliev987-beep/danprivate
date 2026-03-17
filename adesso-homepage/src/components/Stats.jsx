import './Stats.css'

const stats = [
  { value: '120+', label: 'Professionals', sub: 'in Italy' },
  { value: '3', label: 'Offices', sub: 'Milan · Lecce · Sofia' },
  { value: '11,100+', label: 'Group employees', sub: 'adesso Group worldwide' },
  { value: '€1.14B', label: 'Group revenue', sub: 'Financial year 2023' },
  { value: '15', label: 'Countries', sub: 'Global presence' },
  { value: '65+', label: 'Offices worldwide', sub: 'adesso Group' },
]

export default function Stats() {
  return (
    <section className="stats section--dark">
      <div className="container">
        <div className="stats__header">
          <p className="section-label">By the numbers</p>
          <h2 className="section-title section-title--white">
            A solid partner for your digital transformation
          </h2>
          <p className="section-desc section-desc--white">
            adesso.it is the Italian branch of adesso Group, listed on the Frankfurt
            Stock Exchange. With over 11,000 professionals across 15 countries,
            we combine local expertise with international scale.
          </p>
        </div>

        <div className="stats__grid">
          {stats.map((s) => (
            <div className="stat-card" key={s.label}>
              <div className="stat-card__value">{s.value}</div>
              <div className="stat-card__label">{s.label}</div>
              <div className="stat-card__sub">{s.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
