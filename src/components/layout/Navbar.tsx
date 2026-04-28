"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown } from "lucide-react";

const navLinks = [
  { label: "Accueil", href: "#accueil" },
  {
    label: "Expertise",
    href: "#expertise",
    dropdown: [
      "Qualité & Management",
      "Sécurité Alimentaire",
      "Certifications Internationales",
      "Autres Référentiels",
    ],
  },
  { label: "Services", href: "#services" },
  { label: "Secteurs", href: "#secteurs" },
  { label: "Pourquoi Nous", href: "#apropos" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm py-3"
          : "bg-transparent py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="#accueil" className="flex items-center group">
            <img 
              src="/logo.png" 
              alt="Quali-Expert Logo" 
              className={`h-16 md:h-20 w-auto object-contain transition-all duration-300 ${!scrolled ? "brightness-[1.2]" : ""}`} 
            />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <div
                key={link.label}
                className="relative"
                onMouseEnter={() => link.dropdown && setActiveDropdown(link.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <a
                  href={link.href}
                  className={`flex items-center gap-1 px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                    scrolled
                      ? "text-dark-700 hover:text-green-600 hover:bg-green-50"
                      : "text-white/80 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {link.label}
                  {link.dropdown && (
                    <ChevronDown
                      size={14}
                      className={`transition-transform duration-200 ${
                        activeDropdown === link.label ? "rotate-180" : ""
                      }`}
                    />
                  )}
                </a>
                {link.dropdown && activeDropdown === link.label && (
                  <div className="absolute top-full left-0 mt-1 w-64 bg-white rounded-2xl shadow-xl border border-gray-100 p-2 dropdown-animate">
                    {link.dropdown.map((item) => (
                      <a
                        key={item}
                        href="#expertise"
                        className="block px-4 py-2.5 text-sm text-dark-700 hover:text-green-600 hover:bg-green-50 rounded-xl transition-all duration-150"
                      >
                        {item}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* CTA */}
          <a
            href="#contact"
            className="hidden lg:inline-flex btn-primary text-sm"
          >
            Devis gratuit
          </a>

          {/* Mobile menu toggle */}
          <button
            className={`lg:hidden p-2 rounded-xl transition-colors ${scrolled ? "hover:bg-gray-100" : "hover:bg-white/10 text-white"}`}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 px-5 py-4 space-y-1 shadow-xl">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="block px-4 py-3 text-sm font-medium text-dark-700 hover:text-green-600 hover:bg-green-50 rounded-xl transition-all"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2">
            <a
              href="#contact"
              className="btn-primary w-full justify-center text-sm"
              onClick={() => setMenuOpen(false)}
            >
              Devis gratuit
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
