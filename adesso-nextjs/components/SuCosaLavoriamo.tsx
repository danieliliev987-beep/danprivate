const newsItems = [
  {
    id: 1,
    image: "https://placehold.co/400x220/c8b4e8/1a1a2e?text=Europa+Digitale",
    tag: "PR",
    tagColor: "bg-green-600",
    title: "COSTRUIRE IL FUTURO DIGITALE DELL'EUROPA",
    date: "05/03/2026",
    cta: "SCOPRI",
  },
  {
    id: 2,
    image: "https://placehold.co/400x220/002B5C/ffffff?text=adesso.it+Event",
    tag: "EVENTI",
    tagColor: "bg-[#0066CC]",
    extraTag: "SPONSOR",
    extraTagColor: "bg-red-600",
    title: "CIO LEADERS SUMMIT 2026",
    date: "03/03/2026",
    cta: "SCOPRI",
  },
  {
    id: 3,
    image: "https://placehold.co/400x220/3a5a8a/ffffff?text=Bamutro+2026",
    tag: "EVENTI",
    tagColor: "bg-[#0066CC]",
    title: "BAMÜTRÖ 2026",
    date: "03/03/2026",
    cta: "SCOPRI",
  },
  {
    id: 4,
    image: "https://placehold.co/400x220/1a3a5a/ffffff?text=Career+Story",
    tag: "CAREER STORY",
    tagColor: "bg-teal-600",
    title: "CAREER STORY – ALESSANDRO ZITO, PROJECT LEADER",
    date: "24/02/2026",
    cta: "SCOPRI",
  },
  {
    id: 5,
    image: "https://placehold.co/400x220/2a4a6a/ffffff?text=AI+Software",
    tag: "APPROFONDIMENTI",
    tagColor: "bg-purple-700",
    title: "AI E SVILUPPO SOFTWARE: LO SPECCHIO DELLA MATURITÀ ORGANIZZATIVA",
    date: "18/02/2026",
    cta: "SCOPRI",
  },
  {
    id: 6,
    image: "https://placehold.co/400x220/4a7a9a/ffffff?text=AUSED+2026",
    tag: "NEWS",
    tagColor: "bg-orange-500",
    title: "ADESSO.IT È SOCIO SOSTENITORE DI AUSED PER IL 2026",
    date: "05/02/2026",
    cta: "SCOPRI",
  },
  {
    id: 7,
    image: "https://placehold.co/400x220/0a2a4a/e8f4ff?text=Whitepaper",
    tag: "WHITEPAPER",
    tagColor: "bg-sky-500",
    title: "WHITEPAPER MODERNIZZAZIONE APPLICATIVA",
    subtitle: "Un'analisi per modernizzare sistemi",
    date: "02/12/2025",
    cta: "SCOPRI",
    isWhitepaper: true,
  },
];

export default function SuCosaLavoriamo() {
  return (
    <section id="cosa-lavoriamo" className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Left: Circle + Title */}
          <div className="flex-shrink-0 flex flex-col items-center lg:items-start">
            <div className="relative">
              <div className="w-48 h-48 bg-[#002B5C] rounded-full flex flex-col items-center justify-center text-white text-center p-6">
                <h2 className="text-lg font-bold tracking-wider uppercase leading-tight">
                  SU COSA<br />LAVORIAMO
                </h2>
              </div>
            </div>
            <div className="mt-6 max-w-xs text-center lg:text-left">
              <p className="text-[#002B5C] text-sm italic leading-relaxed">
                Le storie di successo dei nostri clienti, l&apos;evoluzione dei trend tecnologici, le novità aziendali
              </p>
            </div>
          </div>

          {/* Right: News Grid */}
          <div className="flex-1">
            {/* First row: 3 cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
              {newsItems.slice(0, 3).map((item) => (
                <NewsCard key={item.id} item={item} />
              ))}
            </div>
            {/* Second row: 4 cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              {newsItems.slice(3, 7).map((item) => (
                <NewsCard key={item.id} item={item} small />
              ))}
            </div>
            {/* View All Button */}
            <div className="text-center">
              <a
                href="#"
                className="inline-block bg-[#F5C300] text-[#002B5C] text-xs font-bold px-8 py-3 uppercase tracking-widest hover:bg-yellow-400 transition-colors"
              >
                VEDI TUTTI »
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

interface NewsItem {
  id: number;
  image: string;
  tag: string;
  tagColor: string;
  extraTag?: string;
  extraTagColor?: string;
  title: string;
  subtitle?: string;
  date: string;
  cta: string;
  isWhitepaper?: boolean;
}

function NewsCard({ item, small = false }: { item: NewsItem; small?: boolean }) {
  return (
    <div className="bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow overflow-hidden flex flex-col">
      {/* Image */}
      <div className="relative overflow-hidden" style={{ height: small ? "120px" : "160px" }}>
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover"
        />
        {/* Tags */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          <span className={`${item.tagColor} text-white text-[9px] font-bold px-2 py-0.5 uppercase tracking-wider`}>
            {item.tag}
          </span>
          {item.extraTag && (
            <span className={`${item.extraTagColor} text-white text-[9px] font-bold px-2 py-0.5 uppercase tracking-wider`}>
              {item.extraTag}
            </span>
          )}
        </div>
        {item.isWhitepaper && (
          <div className="absolute bottom-2 left-2">
            <span className="bg-sky-200 text-sky-800 text-[9px] font-bold px-2 py-0.5 uppercase tracking-wider">
              WHITE PAPER
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-3 flex flex-col flex-1">
        <h4 className="text-[#002B5C] text-xs font-bold uppercase leading-snug mb-1 flex-1">
          {item.title}
        </h4>
        {item.subtitle && (
          <p className="text-gray-500 text-[10px] mb-1">{item.subtitle}</p>
        )}
        <div className="flex items-center justify-between mt-2">
          <span className="text-gray-400 text-[10px]">{item.date}</span>
          <a href="#" className="text-[#F5C300] text-[10px] font-bold uppercase tracking-wider hover:text-yellow-600">
            {item.cta}
          </a>
        </div>
      </div>
    </div>
  );
}
