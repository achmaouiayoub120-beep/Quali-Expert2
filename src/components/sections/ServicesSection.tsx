import { CheckCircle2, ArrowRight, FileCheck, Search, ShieldCheck, Globe2, ClipboardList } from "lucide-react";

const services = [
  {
    icon: FileCheck,
    title: "Mise en place de systèmes de management",
    items: [
      "ISO 9001 / 14001 / 22000",
      "Documentation complète",
      "Cartographie des processus",
      "Formation des pilotes de processus",
    ],
    color: "from-green-500 to-green-600",
    iconBg: "bg-green-50 text-green-600",
  },
  {
    icon: Search,
    title: "Audit & Diagnostic",
    items: [
      "Audit interne ISO",
      "Préparation certification",
      "Audit fournisseurs",
      "Gap analysis",
    ],
    color: "from-blue-500 to-blue-600",
    iconBg: "bg-blue-50 text-blue-600",
  },
  {
    icon: ShieldCheck,
    title: "HACCP & Sécurité Alimentaire",
    items: [
      "Étude HACCP complète",
      "Plans de maîtrise sanitaire",
      "Bonnes pratiques d'hygiène",
      "Analyse des dangers",
    ],
    color: "from-[#f39200] to-[#e68a00]",
    iconBg: "bg-orange-50 text-[#f39200]",
  },
  {
    icon: ClipboardList,
    title: "Conformité ONSSA",
    items: [
      "Autorisation sanitaire",
      "Mise à niveau réglementaire",
      "Agrément sanitaire",
      "Suivi des exigences",
    ],
    color: "from-red-500 to-red-600",
    iconBg: "bg-red-50 text-red-600",
  },
  {
    icon: Globe2,
    title: "Accompagnement Export",
    items: [
      "Mise en conformité GFSI",
      "Accès marchés internationaux",
      "Certifications BRCGS / FSSC 22000",
      "Audit éthique SMETA",
    ],
    color: "from-purple-500 to-purple-600",
    iconBg: "bg-purple-50 text-purple-600",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="section-tag-orange">Nos Services</span>
          <h2 className="section-title mb-5">
            Des solutions{" "}
            <span className="text-[#f39200]">complètes et sur mesure</span>
          </h2>
          <p className="text-dark-600 text-lg leading-relaxed">
            De la mise en place à la certification, nous vous accompagnons à chaque étape avec des solutions adaptées à votre secteur et vos objectifs.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className={`group bg-white rounded-3xl border border-gray-100 p-8 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden ${
                  index === services.length - 1 ? "md:col-span-2 lg:col-span-1" : ""
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Top gradient accent */}
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${service.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

                <div className={`w-14 h-14 rounded-2xl ${service.iconBg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon size={26} />
                </div>

                <h3 className="font-bold text-dark text-lg mb-5">{service.title}</h3>

                <ul className="space-y-3 mb-8">
                  {service.items.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckCircle2 size={16} className="text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-dark-600">{item}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#f39200] group-hover:text-[#e68a00] transition-colors"
                >
                  En savoir plus
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 bg-gradient-to-br from-dark to-dark-800 rounded-3xl p-10 lg:p-16 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-green-500/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#f39200]/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />

          <div className="relative z-10">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Besoin d&apos;un accompagnement personnalisé ?
            </h3>
            <p className="text-gray-400 text-base mb-8 max-w-xl mx-auto">
              Chaque entreprise est unique. Contactez-nous pour un diagnostic gratuit adapté à votre situation.
            </p>
            <a href="#contact" className="btn-orange text-base px-10 py-4 inline-flex items-center gap-2">
              Demander un devis gratuit
              <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
