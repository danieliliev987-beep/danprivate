export default function ChiSiamo() {
  return (
    <section id="chi-siamo" className="relative overflow-hidden">
      <div className="flex flex-col lg:flex-row min-h-[420px]">
        {/* Left: Dark Blue Panel */}
        <div className="bg-[#002B5C] lg:w-[320px] flex-shrink-0 flex flex-col justify-end p-8 pb-12 relative z-10">
          {/* Decorative circle element */}
          <div className="absolute top-8 left-8 w-48 h-48 bg-[#0a3a7a] rounded-full opacity-60" />
          <div className="relative z-10">
            <h2 className="text-white text-2xl font-bold uppercase tracking-widest mb-4">
              CHI SIAMO
            </h2>
            <p className="text-white/80 text-sm leading-relaxed italic">
              adesso.it siamo il partner ideale per affrontare le sfide più innovative della trasformazione digitale.
            </p>
          </div>
        </div>

        {/* Right: Image */}
        <div className="flex-1 relative min-h-[300px] lg:min-h-0">
          <img
            src="https://placehold.co/1100x420/3a5a8a/ffffff?text=Digital+Factory+Meeting+Room"
            alt="Chi siamo - adesso.it office"
            className="w-full h-full object-cover"
          />
          {/* Great Place to Work Badge */}
          <div className="absolute top-6 right-6 bg-white rounded-sm shadow-lg p-3 w-28 text-center">
            <div className="text-[#002B5C] text-[9px] font-bold uppercase tracking-wide leading-tight mb-1">
              Great Place
            </div>
            <div className="text-[#002B5C] text-[9px] font-medium leading-tight mb-1">
              to
            </div>
            <div className="text-[#002B5C] text-xl font-black leading-tight">
              Work.
            </div>
            <div className="border-t border-gray-200 mt-1 pt-1">
              <div className="bg-[#002B5C] text-white text-[7px] font-bold px-1 py-0.5 uppercase tracking-wider">
                Certified
              </div>
              <div className="text-gray-500 text-[7px] mt-0.5">
                NOV 2025-NOV 2026
              </div>
            </div>
          </div>

          {/* Dark overlay gradient on left edge to blend with panel */}
          <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#002B5C]/30 to-transparent pointer-events-none" />
        </div>
      </div>
    </section>
  );
}
