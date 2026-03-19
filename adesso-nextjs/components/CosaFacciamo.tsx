const services = [
  {
    icon: (
      <svg className="w-12 h-12" viewBox="0 0 64 64" fill="none" stroke="#002B5C" strokeWidth="2">
        <circle cx="32" cy="32" r="20" />
        <path d="M32 12 L32 52 M12 32 L52 32" strokeLinecap="round"/>
        <path d="M20 20 L44 44 M44 20 L20 44" strokeLinecap="round"/>
        <circle cx="32" cy="32" r="6" fill="#002B5C"/>
      </svg>
    ),
    title: "SVILUPPO\nSOFTWARE AGILE",
    description:
      "Realizziamo applicazioni con tecnologie allo stato dell'arte grazie a un approccio agile, per innovare in modo concreto e misurabile",
  },
  {
    icon: (
      <svg className="w-12 h-12" viewBox="0 0 64 64" fill="none" stroke="#002B5C" strokeWidth="2">
        <rect x="8" y="20" width="20" height="14" rx="2"/>
        <rect x="36" y="30" width="20" height="14" rx="2"/>
        <path d="M28 27 L36 37" strokeLinecap="round"/>
        <path d="M40 20 L44 24 L40 28" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M24 36 L20 40 L24 44" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "MODERNIZZAZIONE\nAPPLICAZIONI",
    description:
      "Ristrutturiamo l'architettura applicativa verso paradigmi cloud native, per ottenere applicazioni più usabili, evolvibili e scalabili",
  },
  {
    icon: (
      <svg className="w-12 h-12" viewBox="0 0 64 64" fill="none" stroke="#002B5C" strokeWidth="2">
        <path d="M32 8 C20 8 12 18 12 28 C12 40 20 48 32 52 C44 48 52 40 52 28 C52 18 44 8 32 8Z"/>
        <circle cx="32" cy="28" r="8"/>
        <path d="M20 18 L24 22 M44 18 L40 22 M32 12 L32 16 M24 38 L20 42 M40 38 L44 42"/>
      </svg>
    ),
    title: "SCALING AI",
    description:
      "Costruiamo applicazioni agentiche Enterprise, integrate nell'architettura di dati, applicazioni e processi dell'azienda, con un approccio agile e sicuro",
  },
  {
    icon: (
      <svg className="w-12 h-12" viewBox="0 0 64 64" fill="none" stroke="#002B5C" strokeWidth="2">
        <rect x="8" y="14" width="48" height="36" rx="3"/>
        <path d="M22 38 L18 32 L22 26" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M42 38 L46 32 L42 26" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M28 42 L36 22" strokeLinecap="round"/>
      </svg>
    ),
    title: "APPLICAZIONI LOW\nCODE",
    description:
      "Realizziamo e facilitiamo l'adozione di applicazioni per agilizzare i processi collaborativi aziendali e aumentare la produttività",
  },
];

export default function CosaFacciamo() {
  return (
    <section id="cosa-facciamo" className="bg-[#F8F9FA] py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Left: Circle + Title */}
          <div className="flex-shrink-0 flex flex-col items-center lg:items-start">
            <div className="relative">
              <div className="w-48 h-48 bg-[#002B5C] rounded-full flex flex-col items-center justify-center text-white text-center p-6">
                <h2 className="text-xl font-bold tracking-wider uppercase leading-tight mb-3">
                  COSA<br />FACCIAMO
                </h2>
              </div>
            </div>
            <div className="mt-6 max-w-xs text-center lg:text-left">
              <p className="text-[#002B5C] text-sm italic leading-relaxed">
                Progettiamo, realizziamo e facilitiamo l&apos;adozione di soluzioni digitali avendo come obiettivo comune la generazione di valore.
              </p>
            </div>
          </div>

          {/* Right: Service Cards Grid */}
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, i) => (
              <div key={i} className="bg-white p-6 flex flex-col items-center text-center shadow-sm hover:shadow-md transition-shadow">
                {/* Icon */}
                <div className="mb-4 p-3 bg-[#F0F4FA] rounded-full">
                  {service.icon}
                </div>
                {/* Title */}
                <h3 className="text-[#002B5C] text-xs font-bold uppercase tracking-wider mb-3 whitespace-pre-line leading-snug">
                  {service.title}
                </h3>
                {/* Description */}
                <p className="text-gray-600 text-xs leading-relaxed flex-1 mb-4">
                  {service.description}
                </p>
                {/* CTA Button */}
                <a
                  href="#"
                  className="inline-block bg-[#F5C300] text-[#002B5C] text-xs font-bold px-4 py-2 uppercase tracking-wider hover:bg-yellow-400 transition-colors"
                >
                  SCOPRI »
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
