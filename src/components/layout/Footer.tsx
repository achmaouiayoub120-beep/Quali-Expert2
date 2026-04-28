import Link from "next/link";
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark text-white">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <img 
                src="/logo.png" 
                alt="Quali-Expert Logo" 
                className="h-20 w-auto object-contain brightness-0 invert opacity-90 hover:opacity-100 transition-opacity" 
              />
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm mb-6">
              Cabinet de conseil en qualité, sécurité alimentaire et certifications internationales. Accompagnement des entreprises vers la conformité ISO, ONSSA et normes internationales.
            </p>
            <div className="flex items-center gap-3">
              <a href="https://www.linkedin.com/company/quali-expert/" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white/10 hover:bg-green-500 flex items-center justify-center transition-all duration-200 hover:scale-105">
                <Linkedin size={15} />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 hover:bg-green-500 flex items-center justify-center transition-all duration-200 hover:scale-105">
                <Twitter size={15} />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 hover:bg-green-500 flex items-center justify-center transition-all duration-200 hover:scale-105">
                <Facebook size={15} />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-sm font-semibold tracking-widest uppercase text-green-500 mb-5">Navigation</h4>
            <ul className="space-y-3">
              {[
                { name: "Accueil", href: "#accueil" },
                { name: "Expertise", href: "#expertise" },
                { name: "Services", href: "#services" },
                { name: "Secteurs", href: "#secteurs" },
                { name: "Pourquoi Nous", href: "#apropos" },
                { name: "Contact", href: "#contact" },
              ].map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="text-sm text-gray-400 hover:text-white hover:translate-x-1 inline-block transition-all duration-200"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold tracking-widest uppercase text-green-500 mb-5">Contact</h4>
            <ul className="space-y-3">
              <li>
                <a href="mailto:contact@quali-expert.info" className="flex items-center gap-2.5 text-sm text-gray-400 hover:text-white transition-colors group">
                  <Mail size={15} className="text-green-500 flex-shrink-0" />
                  contact@quali-expert.info
                </a>
              </li>
              <li>
                <a href="tel:+212661056313" className="flex items-center gap-2.5 text-sm text-gray-400 hover:text-white transition-colors">
                  <Phone size={15} className="text-green-500 flex-shrink-0" />
                  +212 661 056 313
                </a>
              </li>
              <li>
                <a href="https://www.quali-expert.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 text-sm text-gray-400 hover:text-white transition-colors">
                  <svg className="w-[15px] h-[15px] text-green-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" /></svg>
                  www.quali-expert.com
                </a>
              </li>
              <li>
                <span className="flex items-start gap-2.5 text-sm text-gray-400">
                  <MapPin size={15} className="text-green-500 flex-shrink-0 mt-0.5" />
                  Casablanca, Maroc
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gray-500">
            © {currentYear} Quali-Expert. Tous droits réservés.
          </p>
          <div className="flex items-center gap-5">
            <a href="#" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">Mentions légales</a>
            <a href="#" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">Politique de confidentialité</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
