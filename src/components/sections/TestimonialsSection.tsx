import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    quote: "Grâce à Quali-Expert, nous avons obtenu notre certification ISO 9001 rapidement et efficacement. Un accompagnement professionnel et sur mesure.",
    author: "Mohamed B.",
    role: "Directeur Qualité",
    company: "Entreprise Agroalimentaire, Casablanca",
    rating: 5,
  },
  {
    quote: "L'équipe de Quali-Expert nous a permis de décrocher notre agrément ONSSA en un temps record. Leur connaissance de la réglementation marocaine est exceptionnelle.",
    author: "Fatima Z.",
    role: "Directrice Générale",
    company: "Société de Conserves, Agadir",
    rating: 5,
  },
  {
    quote: "Notre certification BRCGS obtenue du premier coup grâce à un accompagnement rigoureux. Quali-Expert comprend les exigences de l'export.",
    author: "Karim A.",
    role: "Responsable Export",
    company: "Producteur de Thé, Tanger",
    rating: 5,
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="section-tag">Témoignages</span>
          <h2 className="section-title mb-5">
            Ils nous font{" "}
            <span className="text-green-500">confiance</span>
          </h2>
          <p className="text-dark-600 text-lg leading-relaxed">
            Découvrez les retours de nos clients qui ont réussi leur certification avec Quali-Expert.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.author}
              className="group bg-white rounded-3xl border border-gray-100 p-8 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Quote icon */}
              <div className="absolute top-6 right-6 opacity-10 group-hover:opacity-20 transition-opacity">
                <Quote size={40} className="text-green-500" />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} size={16} className="text-[#f39200] fill-[#f39200]" />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-dark-700 text-sm leading-relaxed mb-8 italic">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>

              {/* Author */}
              <div className="border-t border-gray-100 pt-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-white font-bold text-lg">
                    {testimonial.author.charAt(0)}
                  </div>
                  <div>
                    <div className="font-bold text-dark text-sm">{testimonial.author}</div>
                    <div className="text-xs text-dark-600">{testimonial.role}</div>
                    <div className="text-xs text-green-600 font-medium">{testimonial.company}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
