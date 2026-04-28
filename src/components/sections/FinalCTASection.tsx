import { ArrowRight, Phone, Mail, Globe } from "lucide-react";

export default function FinalCTASection() {
  return (
    <section className="py-24 bg-gradient-to-br from-dark via-[#1a2744] to-dark relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-green-500/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#f39200]/5 rounded-full blur-[100px]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:64px_64px]" />
      </div>

      <div className="max-w-4xl mx-auto px-5 lg:px-8 text-center relative z-10">
        <h2 className="text-3xl md:text-5xl font-extrabold text-white leading-tight mb-6">
          Vous souhaitez obtenir une certification ou être{" "}
          <span className="text-green-400">conforme ONSSA</span> ?
        </h2>

        <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
          Contactez-nous dès aujourd&apos;hui pour un diagnostic gratuit et personnalisé de votre situation.
        </p>

        {/* Contact info */}
        <div className="flex flex-wrap justify-center gap-6 mb-10">
          <a href="tel:+212661056313" className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors group">
            <div className="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center group-hover:bg-green-500/20 transition-colors">
              <Phone size={18} className="text-green-400" />
            </div>
            <span className="text-sm font-medium">+212 661 056 313</span>
          </a>
          <a href="mailto:contact@quali-expert.info" className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors group">
            <div className="w-10 h-10 rounded-xl bg-[#f39200]/10 flex items-center justify-center group-hover:bg-[#f39200]/20 transition-colors">
              <Mail size={18} className="text-[#f39200]" />
            </div>
            <span className="text-sm font-medium">contact@quali-expert.info</span>
          </a>
          <a href="https://www.quali-expert.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors group">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center group-hover:bg-blue-500/20 transition-colors">
              <Globe size={18} className="text-blue-400" />
            </div>
            <span className="text-sm font-medium">www.quali-expert.com</span>
          </a>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a href="#contact" className="btn-primary text-base px-10 py-4 group">
            Demander un devis
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a href="#contact" className="btn-outline border-[#f39200]/50 text-[#f39200] hover:bg-[#f39200]/10 hover:border-[#f39200] text-base px-10 py-4">
            Être rappelé
          </a>
        </div>
      </div>
    </section>
  );
}
