"use client";

import { Award, Building2, Handshake, ShieldCheck } from "lucide-react";

const stats = [
  {
    icon: Award,
    value: "+15 ans",
    label: "d'expérience en qualité et agroalimentaire",
    color: "from-green-500 to-green-600",
    iconBg: "bg-green-50 text-green-600",
  },
  {
    icon: Building2,
    value: "+100",
    label: "entreprises accompagnées",
    color: "from-[#f39200] to-[#e68a00]",
    iconBg: "bg-orange-50 text-[#f39200]",
  },
  {
    icon: Handshake,
    value: "Référencé",
    label: "Programmes d'appui (Maroc PME, BERD)",
    color: "from-blue-500 to-blue-600",
    iconBg: "bg-blue-50 text-blue-600",
  },
  {
    icon: ShieldCheck,
    value: "Expertise",
    label: "reconnue en normes ISO, HACCP et conformité ONSSA",
    color: "from-purple-500 to-purple-600",
    iconBg: "bg-purple-50 text-purple-600",
  },
];

export default function CredibilitySection() {
  return (
    <section className="relative -mt-1 bg-white py-16 z-20">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="group relative bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Colored top accent */}
                <div className={`absolute top-0 left-6 right-6 h-1 bg-gradient-to-r ${stat.color} rounded-b-full opacity-60 group-hover:opacity-100 transition-opacity`} />
                
                <div className={`w-12 h-12 rounded-xl ${stat.iconBg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon size={22} />
                </div>
                <div className="text-2xl font-extrabold text-dark mb-1">{stat.value}</div>
                <p className="text-sm text-dark-600 leading-relaxed">{stat.label}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
