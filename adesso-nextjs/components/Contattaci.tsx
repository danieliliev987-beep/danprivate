"use client";

import { useState } from "react";

export default function Contattaci() {
  const [form, setForm] = useState({
    nome: "",
    email: "",
    telefono: "",
    messaggio: "",
    privacy: false,
    newsletter: false,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const target = e.target as HTMLInputElement;
    const value = target.type === "checkbox" ? target.checked : target.value;
    setForm((prev) => ({ ...prev, [target.name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission logic
  };

  return (
    <section id="contattaci" className="bg-[#F8F9FA] py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Left: Info */}
          <div className="lg:w-64 flex-shrink-0">
            <h2 className="text-[#002B5C] text-xl font-bold uppercase tracking-widest mb-4">
              CONTATTACI
            </h2>
            <p className="text-gray-600 text-sm leading-relaxed">
              compila il form per entrare in contatto con noi
            </p>
          </div>

          {/* Right: Form */}
          <div className="flex-1 max-w-3xl">
            <form onSubmit={handleSubmit} className="flex flex-col lg:flex-row gap-6">
              {/* Form Fields */}
              <div className="flex-1 flex flex-col gap-3">
                <input
                  type="text"
                  name="nome"
                  value={form.nome}
                  onChange={handleChange}
                  placeholder="Nome e Cognome"
                  className="border-b border-gray-300 bg-transparent px-0 py-2 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#0066CC] transition-colors"
                />
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Email"
                  className="border-b border-gray-300 bg-transparent px-0 py-2 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#0066CC] transition-colors"
                />
                <input
                  type="tel"
                  name="telefono"
                  value={form.telefono}
                  onChange={handleChange}
                  placeholder="Telefono (opzionale)"
                  className="border-b border-gray-300 bg-transparent px-0 py-2 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#0066CC] transition-colors"
                />
                <textarea
                  name="messaggio"
                  value={form.messaggio}
                  onChange={handleChange}
                  placeholder="Messaggio"
                  rows={4}
                  className="border-b border-gray-300 bg-transparent px-0 py-2 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#0066CC] transition-colors resize-none"
                />
              </div>

              {/* Privacy + Submit */}
              <div className="lg:w-72 flex flex-col justify-between gap-4">
                <div className="flex flex-col gap-3">
                  <label className="flex items-start gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      name="privacy"
                      checked={form.privacy}
                      onChange={handleChange}
                      className="mt-0.5 w-3 h-3 accent-[#0066CC] flex-shrink-0"
                    />
                    <span className="text-[11px] text-gray-600 leading-relaxed">
                      Ho letto l&apos;informativa privacy
                    </span>
                  </label>
                  <label className="flex items-start gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      name="newsletter"
                      checked={form.newsletter}
                      onChange={handleChange}
                      className="mt-0.5 w-3 h-3 accent-[#0066CC] flex-shrink-0"
                    />
                    <span className="text-[11px] text-gray-600 leading-relaxed">
                      Presto il consenso al trattamento dei miei dati personali per l&apos;iscrizione alla newsletter adesso e di comunicazioni promozionali e commerciali o per proporre informazioni alle acquisizioni di prodotti e servizi
                    </span>
                  </label>
                </div>

                <div>
                  <button
                    type="submit"
                    className="bg-[#F5C300] text-[#002B5C] text-sm font-bold px-10 py-3 uppercase tracking-widest hover:bg-yellow-400 transition-colors"
                  >
                    INVIA
                  </button>
                  <p className="text-[9px] text-gray-400 mt-2">form version: 1.0.0</p>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
