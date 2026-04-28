const sectors = [
  {
    title: "Agroalimentaire",
    desc: "Boissons, thé, conserves, produits laitiers…",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8.25v-1.5m0 1.5c-1.355 0-2.697.056-4.024.166C6.845 8.51 6 9.473 6 10.608v2.513m6-4.87c1.355 0 2.697.055 4.024.165C17.155 8.51 18 9.473 18 10.608v2.513m-3-4.87v-1.5m-6 1.5v-1.5m12 9.75l-1.5.75a3.354 3.354 0 01-3 0 3.354 3.354 0 00-3 0 3.354 3.354 0 01-3 0 3.354 3.354 0 00-3 0 3.354 3.354 0 01-3 0L3 16.5m15-3.38a48.474 48.474 0 00-6-.37c-2.032 0-4.034.126-6 .37m12 0c.39.049.777.102 1.163.16 1.07.16 1.837 1.094 1.837 2.175v5.17c0 .62-.504 1.124-1.125 1.124H4.125A1.125 1.125 0 013 20.625v-5.17c0-1.08.768-2.014 1.837-2.174A47.78 47.78 0 016 13.12M12.265 3.11a.375.375 0 11-.53 0L12 2.845l.265.265z" />
      </svg>
    ),
    gradient: "from-orange-50 to-orange-100/50",
    iconColor: "text-[#f39200]",
  },
  {
    title: "Industrie",
    desc: "Manufacturing, production, transformation",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3H21m-3.75 3H21" />
      </svg>
    ),
    gradient: "from-blue-50 to-blue-100/50",
    iconColor: "text-blue-600",
  },
  {
    title: "Cosmétique",
    desc: "ISO 22716, BPF, contrôle qualité",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 13v8a1 1 0 001 1h8a1 1 0 001-1v-8Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M16 13V9a1 1 0 00-1-1h-6a1 1 0 00-1 1v4" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 8V4.5a1.5 1.5 0 011.5-1.5 1.5 1.5 0 011.5 1.5V8" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 4.5V4a1 1 0 011-1h4a1 1 0 011 1v.5" />
      </svg>
    ),
    gradient: "from-purple-50 to-purple-100/50",
    iconColor: "text-purple-600",
  },
  {
    title: "Restauration & Cuisines centrales",
    desc: "HACCP, hygiène, plans de maîtrise",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.047 8.287 8.287 0 009 9.601a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18a3.75 3.75 0 00.495-7.467 5.99 5.99 0 00-1.925 3.546 5.974 5.974 0 01-2.133-1.001A3.75 3.75 0 0012 18z" />
      </svg>
    ),
    gradient: "from-red-50 to-red-100/50",
    iconColor: "text-red-500",
  },
  {
    title: "Exportateurs",
    desc: "BRCGS, FSSC, accès marchés internationaux",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
      </svg>
    ),
    gradient: "from-green-50 to-green-100/50",
    iconColor: "text-green-600",
  },
];

export default function SectorsSection() {
  return (
    <section id="secteurs" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="section-tag">Secteurs d&apos;Activité</span>
          <h2 className="section-title mb-5">
            Nous intervenons dans{" "}
            <span className="text-green-500">votre secteur</span>
          </h2>
          <p className="text-dark-600 text-lg leading-relaxed">
            Une expertise adaptée aux exigences spécifiques de chaque industrie.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sectors.map((sector, index) => (
            <div
              key={sector.title}
              className={`group bg-gradient-to-br ${sector.gradient} border border-gray-200/80 rounded-2xl p-7 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 bg-white ${
                index >= 3 ? "sm:col-span-1" : ""
              }`}
            >
              <div className={`w-14 h-14 rounded-2xl bg-white ${sector.iconColor} flex items-center justify-center mb-5 shadow-sm group-hover:scale-110 transition-transform duration-300`}>
                {sector.icon}
              </div>
              <h3 className="font-bold text-dark text-lg mb-2">{sector.title}</h3>
              <p className="text-dark-600 text-sm leading-relaxed">{sector.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
