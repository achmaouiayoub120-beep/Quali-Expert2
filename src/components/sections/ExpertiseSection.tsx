import { ShieldCheck, Leaf, Globe2, Sparkles } from "lucide-react";

const domains = [
  {
    icon: ShieldCheck,
    title: "Qualité & Management",
    color: "from-green-500/10 to-green-500/5",
    iconBg: "bg-green-100 text-green-700",
    accent: "bg-green-500",
    items: [
      { code: "ISO 9001", desc: "Management de la Qualité" },
      { code: "ISO 14001", desc: "Management Environnemental" },
      { code: "ISO 45001", desc: "Santé & Sécurité au Travail" },
    ],
  },
  {
    icon: Leaf,
    title: "Sécurité Alimentaire",
    color: "from-orange-500/10 to-orange-500/5",
    iconBg: "bg-orange-100 text-orange-700",
    accent: "bg-[#f39200]",
    items: [
      { code: "HACCP", desc: "Codex Alimentarius" },
      { code: "ISO 22000", desc: "Sécurité des Aliments" },
      { code: "ONSSA", desc: "Conformité Réglementaire" },
    ],
  },
  {
    icon: Globe2,
    title: "Certifications Internationales",
    color: "from-blue-500/10 to-blue-500/5",
    iconBg: "bg-blue-100 text-blue-700",
    accent: "bg-blue-500",
    items: [
      { code: "BRCGS", desc: "British Retail Consortium" },
      { code: "FSSC 22000", desc: "Norme GFSI" },
      { code: "SMETA", desc: "Audit Éthique et Social" },
    ],
  },
  {
    icon: Sparkles,
    title: "Autres Référentiels",
    color: "from-purple-500/10 to-purple-500/5",
    iconBg: "bg-purple-100 text-purple-700",
    accent: "bg-purple-500",
    items: [
      { code: "ISO 22716", desc: "Cosmétiques (BPF)" },
      { code: "IFS Food", desc: "Sécurité Alimentaire" },
      { code: "ISO 17025", desc: "Laboratoires d'essai" },
    ],
  },
];

export default function ExpertiseSection() {
  return (
    <section id="expertise" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="section-tag">Nos Domaines d&apos;Expertise</span>
          <h2 className="section-title mb-5">
            Une expertise{" "}
            <span className="text-green-500">multi-référentiels</span>
          </h2>
          <p className="text-dark-600 text-lg leading-relaxed">
            De l&apos;ISO au BRCGS, en passant par l&apos;HACCP et la conformité ONSSA, nous maîtrisons les normes qui comptent pour votre activité.
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {domains.map((domain, index) => {
            const Icon = domain.icon;
            return (
              <div
                key={domain.title}
                className="group bg-white rounded-3xl border border-gray-100 p-8 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Accent line */}
                <div className={`absolute top-0 left-0 w-1.5 h-full ${domain.accent} rounded-r-full opacity-40 group-hover:opacity-100 transition-opacity`} />

                <div className="flex items-start gap-5 mb-6">
                  <div className={`w-14 h-14 rounded-2xl ${domain.iconBg} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon size={26} />
                  </div>
                  <div>
                    <h3 className="font-bold text-dark text-xl mb-1">{domain.title}</h3>
                    <p className="text-sm text-dark-600">{domain.items.length} référentiels</p>
                  </div>
                </div>

                <div className="space-y-3">
                  {domain.items.map((item) => (
                    <div
                      key={item.code}
                      className="flex items-center gap-4 bg-gray-50 rounded-xl px-5 py-3.5 group-hover:bg-gray-100/70 transition-colors"
                    >
                      <span className="text-sm font-bold text-dark min-w-[100px]">{item.code}</span>
                      <span className="text-sm text-dark-600">{item.desc}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
