import { Search, ClipboardList, Settings, Users, FileSearch, Award } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Diagnostic initial",
    description: "Analyse complète de votre organisation, identification des écarts et des priorités.",
    color: "bg-green-500",
  },
  {
    number: "02",
    icon: ClipboardList,
    title: "Plan d'action personnalisé",
    description: "Feuille de route sur mesure avec objectifs, délais et ressources nécessaires.",
    color: "bg-blue-500",
  },
  {
    number: "03",
    icon: Settings,
    title: "Mise en place du système",
    description: "Déploiement opérationnel du système de management avec vos équipes.",
    color: "bg-[#f39200]",
  },
  {
    number: "04",
    icon: Users,
    title: "Formation des équipes",
    description: "Transfert de compétences pour garantir l'autonomie et la pérennité.",
    color: "bg-purple-500",
  },
  {
    number: "05",
    icon: FileSearch,
    title: "Audit interne",
    description: "Vérification de la conformité et identification des derniers ajustements.",
    color: "bg-teal-500",
  },
  {
    number: "06",
    icon: Award,
    title: "Accompagnement certification",
    description: "Préparation et suivi jusqu'à l'obtention de votre certification.",
    color: "bg-red-500",
  },
];

export default function ProcessSection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="section-tag-orange">Notre Process</span>
          <h2 className="section-title mb-5">
            Comment nous{" "}
            <span className="text-[#f39200]">travaillons</span>
          </h2>
          <p className="text-dark-600 text-lg leading-relaxed">
            Une méthode éprouvée en 6 étapes pour vous accompagner de A à Z vers la certification.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line (desktop) */}
          <div className="hidden lg:block absolute top-[52px] left-[calc(8.33%+24px)] right-[calc(8.33%+24px)] h-0.5 bg-gradient-to-r from-green-200 via-[#f39200]/30 to-red-200" />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={step.title} className="relative group text-center">
                  {/* Step number + icon */}
                  <div className="relative z-10 flex flex-col items-center mb-6">
                    <div className={`w-16 h-16 rounded-2xl ${step.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300 mb-4`}>
                      <Icon size={28} className="text-white" />
                    </div>
                    <span className="absolute -top-2 -right-2 bg-dark text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shadow-md">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="font-bold text-dark text-lg mb-2">{step.title}</h3>
                  <p className="text-dark-600 text-sm leading-relaxed max-w-xs mx-auto">{step.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom note */}
        <div className="mt-16 bg-gradient-to-r from-green-50 to-green-100/50 border border-green-100 rounded-2xl p-8 flex flex-col sm:flex-row items-center gap-6">
          <div className="w-14 h-14 rounded-xl bg-green-500 flex items-center justify-center flex-shrink-0 shadow-lg shadow-green-500/30">
            <Search size={24} className="text-white" />
          </div>
          <div className="flex-1 text-center sm:text-left">
            <h4 className="font-bold text-dark text-lg mb-1">
              Tout commence par un diagnostic gratuit
            </h4>
            <p className="text-dark-600 text-sm">
              30 minutes pour comprendre votre situation et définir la feuille de route adaptée.
            </p>
          </div>
          <a href="#contact" className="btn-primary whitespace-nowrap text-sm flex-shrink-0">
            Réserver mon diagnostic
          </a>
        </div>
      </div>
    </section>
  );
}
