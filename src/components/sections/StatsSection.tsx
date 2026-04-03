import { useScrollAnimation, useParallax } from "@/hooks/useScrollAnimation";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Users, MapPin, Sparkles } from "lucide-react";

const statistics = [
  { value: "50K+", label: "Viajes Realizados", icon: TrendingUp },
  { value: "12K+", label: "Usuarios Activos", icon: Users },
  { value: "100%", label: "Cobertura en Salta", icon: MapPin },
  { value: "4.9★", label: "Valoración Promedio", icon: Sparkles },
];

export function StatsSection() {
  const parallaxOffset = useParallax(0.1);
  const { elementReference, isVisible } = useScrollAnimation(0.15);

  return (
    <section className="relative py-20 overflow-hidden">
      {/* Subtle parallax gradient band */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-fletix-emerald/5 via-fletix-violet/5 to-fletix-cyan/5"
        style={{ transform: `translateY(${parallaxOffset * 0.2}px)` }}
      />
      <div className="absolute inset-0 bg-fletix-surface/80" />

      <div
        ref={elementReference}
        className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <div
          className={`text-center mb-10 ${isVisible ? "animate-slide-up" : "opacity-0"}`}
        >
          <Badge className="bg-white/5 text-white/50 border-white/10 text-xs">
            Fletix en números
          </Badge>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {statistics.map((stat, index) => (
            <StatCard
              key={stat.label}
              stat={stat}
              index={index}
              isVisible={isVisible}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function StatCard({
  stat,
  index,
  isVisible,
}: {
  stat: (typeof statistics)[number];
  index: number;
  isVisible: boolean;
}) {
  const Icon = stat.icon;

  return (
    <div
      className={`text-center group ${isVisible ? "animate-scale-in" : "opacity-0"}`}
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div className="inline-flex items-center justify-center mb-3 opacity-30 group-hover:opacity-60 transition-opacity">
        <Icon className="size-5 text-fletix-emerald" />
      </div>
      <p className="text-3xl sm:text-4xl font-extrabold text-white mb-1 tracking-tight">
        {stat.value}
      </p>
      <p className="text-white/35 text-sm font-medium">{stat.label}</p>
    </div>
  );
}
