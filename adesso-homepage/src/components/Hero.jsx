import { useState } from 'react'
import './Hero.css'

const slides = [
  {
    type: 'Press Release',
    date: '23 giugno 2025',
    title: 'ADESSO.IT SCELTA DA AMPLIFON COME PARTNER PER LA STRATEGIA DI INNOVAZIONE DIGITALE',
    cta: 'LEGGI IL COMUNICATO STAMPA',
    bg: 'slide-bg--amplifon',
  },
  {
    type: 'News',
    date: '15 maggio 2025',
    title: 'ADESSO.IT RAFFORZA LA SUA PRESENZA NEL SETTORE BANCARIO CON NUOVI PROGETTI STRATEGICI',
    cta: 'SCOPRI DI PIÙ',
    bg: 'slide-bg--banking',
  },
  {
    type: 'Evento',
    date: '10 aprile 2025',
    title: "ADESSO.IT AL CIO LEADERS SUMMIT 2025: INNOVAZIONE E TRASFORMAZIONE DIGITALE",
    cta: "LEGGI L'ARTICOLO",
    bg: 'slide-bg--event',
  },
]

export default function Hero() {
  const [current, setCurrent] = useState(0)

  return (
    <section className="hero-slider">
      <div className={`hero-slide ${slides[current].bg}`}>
        <div className="hero-slide__overlay" />
        <div className="hero-slide__content">
          <p className="hero-slide__meta">
            {slides[current].type}, {slides[current].date}
          </p>
          <h1 className="hero-slide__title">{slides[current].title}</h1>
          <a href="#" className="hero-slide__cta">
            {slides[current].cta}
          </a>
        </div>
        <div className="hero-slider__dots">
          {slides.map((_, i) => (
            <button
              key={i}
              className={`hero-slider__dot${i === current ? ' active' : ''}`}
              onClick={() => setCurrent(i)}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
