import { CheckCircle2 } from "lucide-react";

const reasons = [
  {
    title: "Expertise terrain",
    description: "Agroalimentaire, industrie, cosmétique — une connaissance approfondie de vos métiers.",
  },
  {
    title: "Approche pratique et opérationnelle",
    description: "Des systèmes conçus pour être utilisés au quotidien, pas pour accumuler la poussière.",
  },
  {
    title: "Accompagnement jusqu'à certification",
    description: "Du diagnostic initial jusqu'à l'obtention de votre certification.",
  },
  {
    title: "Solutions adaptées aux PME marocaines",
    description: "Des méthodes et tarifs pensés pour la réalité des entreprises marocaines.",
  },
  {
    title: "Gain de temps, conformité garantie",
    description: "Notre méthodologie éprouvée assure votre conformité dès le premier audit.",
  },
];

export default function WhyUsSection() {
  return (
    <section id="apropos" className="py-24 bg-dark relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full bg-green-500/5 blur-[100px]" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-[#f39200]/5 blur-[100px]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:64px_64px]" />
      </div>

      <div className="max-w-7xl mx-auto px-5 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-green-400 text-sm font-semibold tracking-widest uppercase mb-3 block">
            Pourquoi Nous Choisir
          </span>
          <h2 className="section-title-white mb-5">
            Un positionnement <span className="text-green-400">premium</span>
          </h2>
          <p className="text-gray-400 text-lg leading-relaxed">
            Notre expertise terrain et notre engagement pour les résultats font la différence.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason) => (
            <div
              key={reason.title}
              className="group border border-white/10 rounded-2xl p-7 hover:border-green-500/30 hover:bg-white/5 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center mb-5 group-hover:bg-green-500/20 group-hover:scale-110 transition-all duration-300">
                <CheckCircle2 size={24} className="text-green-400" />
              </div>
              <h3 className="font-bold text-white text-lg mb-3 group-hover:text-green-400 transition-colors">
                {reason.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed group-hover:text-gray-400 transition-colors">
                {reason.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 pt-12 border-t border-white/10">
          {[
            { value: "+15", suffix: "ans", label: "d'expérience" },
            { value: "+100", suffix: "", label: "entreprises" },
            { value: "98", suffix: "%", label: "satisfaction" },
            { value: "+50", suffix: "", label: "certifications" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl md:text-4xl font-extrabold text-white">
                {stat.value}<span className="text-green-400">{stat.suffix}</span>
              </div>
              <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
