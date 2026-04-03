import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Quote } from "lucide-react";

const testimonials = [
  {
    name: "Carolina M.",
    role: "Pasajera frecuente",
    quote:
      "Fletix cambió mi forma de moverme por Salta. Los puntos son reales y ya me gané 3 viajes gratis. ¡Increíble!",
    rating: 5,
  },
  {
    name: "Martín R.",
    role: "Conductor verificado",
    quote:
      "Como conductor, las ganancias son justas y los bonos semanales son un incentivo genial. Mejor que cualquier otra app.",
    rating: 5,
  },
  {
    name: "Lucía G.",
    role: "Pasajera VIP",
    quote:
      "La seguridad me da tranquilidad total. Puedo compartir mi viaje en tiempo real con mi familia. 10/10.",
    rating: 5,
  },
];

export function TestimonialsSection() {
  const { elementReference, isVisible } = useScrollAnimation(0.1);

  return (
    <section className="relative py-24 lg:py-32 bg-gradient-section">
      <div ref={elementReference} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <TestimonialsSectionHeader isVisible={isVisible} />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={testimonial.name}
              testimonial={testimonial}
              index={index}
              isVisible={isVisible}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialsSectionHeader({ isVisible }: { isVisible: boolean }) {
  return (
    <div className={`text-center mb-14 ${isVisible ? "animate-slide-up" : "opacity-0"}`}>
      <p className="text-fletix-cyan font-semibold text-sm uppercase tracking-widest mb-3">
        Testimonios
      </p>
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-5">
        Lo que dicen{" "}
        <span className="text-gradient-primary">nuestros usuarios</span>
      </h2>
    </div>
  );
}

function TestimonialCard({
  testimonial,
  index,
  isVisible,
}: {
  testimonial: (typeof testimonials)[number];
  index: number;
  isVisible: boolean;
}) {
  return (
    <Card
      className={`glass-card border-white/5 hover:border-white/10 transition-all duration-500 ${
        isVisible ? "animate-slide-up" : "opacity-0"
      }`}
      style={{ animationDelay: `${0.15 + index * 0.1}s` }}
    >
      <CardContent className="p-6">
        <Quote className="size-5 text-fletix-emerald/40 mb-4" />
        <p className="text-white/60 text-sm leading-relaxed mb-5 italic">
          "{testimonial.quote}"
        </p>
        <div className="flex items-center gap-3">
          <div className="size-10 rounded-full bg-gradient-to-br from-fletix-emerald to-fletix-cyan flex items-center justify-center text-white font-bold text-sm">
            {testimonial.name.charAt(0)}
          </div>
          <div>
            <p className="text-white font-semibold text-sm">{testimonial.name}</p>
            <Badge
              variant="secondary"
              className="bg-white/5 text-white/40 border-0 text-[10px] mt-0.5"
            >
              {testimonial.role}
            </Badge>
          </div>
          <div className="ml-auto flex gap-0.5">
            {Array.from({ length: testimonial.rating }).map((_, starIndex) => (
              <span key={starIndex} className="text-fletix-gold text-xs">★</span>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
