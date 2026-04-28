import { ArrowRight, FileSearch } from "lucide-react";

export default function HeroSection() {
  return (
    <section
      id="accueil"
      className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#1a2744] to-[#0F172A]"
    >
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 right-0 w-[700px] h-[700px] bg-green-500/5 rounded-full blur-[120px] translate-x-1/4 -translate-y-1/4" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#f39200]/5 rounded-full blur-[100px] -translate-x-1/3 translate-y-1/4" />
        {/* Grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px]" />
        {/* Animated gradient orb */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-green-500/3 via-transparent to-transparent rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-20 w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left column */}
          <div>
            <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-semibold px-4 py-2 rounded-full mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              Votre partenaire Qualité & Certifications
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-white leading-[1.15] tracking-tight mb-6">
              Cabinet de Conseil en{" "}
              <span className="text-green-400">Qualité, Sécurité Alimentaire</span>{" "}
              et Certifications Internationales
            </h1>

            <p className="text-base lg:text-lg text-gray-400 leading-relaxed mb-8 max-w-xl">
              Accompagnement des entreprises vers la conformité ISO, ONSSA et normes internationales (BRCGS, FSSC 22000, SMETA) pour réussir au Maroc et à l&apos;export.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <a href="#contact" className="btn-primary text-base group">
                Demander un devis gratuit
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#contact" className="btn-outline border-green-400/50 text-green-400 hover:bg-green-500/10 hover:border-green-400 text-base group">
                <FileSearch size={18} />
                Audit diagnostic offert
              </a>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500">
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                Réponse sous 24h
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                Sans engagement
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                100% confidentiel
              </div>
            </div>
          </div>

          {/* Right column — visual illustration */}
          <div className="relative hidden lg:flex items-center justify-center">
            <div className="relative w-full max-w-[440px]">
              {/* Main card */}
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 shadow-2xl">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-10 h-10 rounded-xl bg-green-500/20 flex items-center justify-center">
                    <svg className="w-5 h-5 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                  </div>
                  <div>
                    <div className="text-white font-semibold text-sm">Certifications Obtenues</div>
                    <div className="text-gray-500 text-xs">Résultats vérifiés</div>
                  </div>
                </div>

                <div className="space-y-4">
                  {[
                    { label: "ISO 9001 / 14001 / 45001", pct: 95 },
                    { label: "HACCP / ISO 22000", pct: 92 },
                    { label: "BRCGS / FSSC 22000", pct: 88 },
                    { label: "Conformité ONSSA", pct: 97 },
                  ].map((item) => (
                    <div key={item.label}>
                      <div className="flex justify-between text-sm mb-1.5">
                        <span className="text-gray-300 font-medium text-xs">{item.label}</span>
                        <span className="text-green-400 font-semibold text-xs">{item.pct}%</span>
                      </div>
                      <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-green-500 to-green-400 rounded-full transition-all duration-1000"
                          style={{ width: `${item.pct}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 pt-6 border-t border-white/10">
                  <div className="text-xs text-gray-500 mb-1">Taux de réussite certification</div>
                  <div className="text-3xl font-bold text-white">
                    98<span className="text-green-400">%</span>
                  </div>
                </div>
              </div>

              {/* Floating card top-right */}
              <div className="absolute -top-4 -right-6 bg-white rounded-2xl p-4 shadow-xl border border-gray-100 float w-52">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center">
                    <svg className="w-5 h-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">Expérience</div>
                    <div className="font-bold text-dark text-lg">+15 ans</div>
                  </div>
                </div>
              </div>

              {/* Floating card bottom-left */}
              <div className="absolute -bottom-4 -left-6 bg-gradient-to-br from-[#f39200] to-[#e68a00] rounded-2xl p-4 shadow-xl w-48">
                <div className="text-xs text-white/80 mb-1">Entreprises accompagnées</div>
                <div className="text-3xl font-bold text-white">+100</div>
                <div className="text-xs text-white/60 mt-1">au Maroc & à l&apos;international</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
