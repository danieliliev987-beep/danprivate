"use client";

import { useState } from "react";
import Image from "next/image";

const slides = [
  {
    id: 1,
    image: "https://placehold.co/1400x600/1a3a6b/ffffff?text=Amplifon+Building",
    category: "Press Release",
    date: "23 giugno 2025",
    title: "ADESSO.IT SCELTA DA AMPLIFON COME PARTNER PER LA STRATEGIA DI INNOVAZIONE DIGITALE",
    cta: "LEGGI IL COMUNICATO STAMPA",
  },
  {
    id: 2,
    image: "https://placehold.co/1400x600/002B5C/ffffff?text=Digital+Innovation",
    category: "News",
    date: "15 giugno 2025",
    title: "ADESSO.IT LEADER NELLA TRASFORMAZIONE DIGITALE PER LE IMPRESE ITALIANE",
    cta: "SCOPRI DI PIÙ",
  },
  {
    id: 3,
    image: "https://placehold.co/1400x600/0a4a8a/ffffff?text=Agile+Development",
    category: "Evento",
    date: "10 giugno 2025",
    title: "ADESSO.IT AL CIO LEADERS SUMMIT 2025: INNOVAZIONE E FUTURO DIGITALE",
    cta: "LEGGI L'ARTICOLO",
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c - 1 + slides.length) % slides.length);
  const next = () => setCurrent((c) => (c + 1) % slides.length);

  const slide = slides[current];

  return (
    <section className="relative w-full overflow-hidden" style={{ height: "520px" }}>
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={slide.image}
          alt={slide.title}
          className="w-full h-full object-cover transition-all duration-500"
        />
        {/* Dark gradient overlay bottom */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#002B5C]/90 via-[#002B5C]/40 to-transparent" />
      </div>

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 pb-12 px-4 sm:px-8 lg:px-16 max-w-4xl">
        <p className="text-white/80 text-xs mb-3 uppercase tracking-wider">
          {slide.category}, {slide.date}
        </p>
        <h1 className="text-white text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight mb-6 uppercase">
          {slide.title}
        </h1>
        <a
          href="#"
          className="inline-block bg-[#F5C300] text-[#002B5C] text-xs font-bold px-5 py-3 uppercase tracking-widest hover:bg-yellow-400 transition-colors"
        >
          {slide.cta} »
        </a>
      </div>

      {/* Slider Navigation Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-3">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`transition-all duration-300 ${
              i === current
                ? "w-8 h-2 bg-[#F5C300] rounded-sm"
                : "w-2 h-2 bg-white/50 rounded-full hover:bg-white/80"
            }`}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Arrow controls */}
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white p-2 rounded-full transition-colors"
        aria-label="Slide precedente"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white p-2 rounded-full transition-colors"
        aria-label="Slide successiva"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </section>
  );
}
