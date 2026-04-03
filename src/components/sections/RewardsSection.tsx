import { useScrollAnimation, useParallax } from "@/hooks/useScrollAnimation";
import { Badge } from "@/components/ui/badge";
import {
  Gem,
  Gift,
  Crown,
  Banknote,
  Users,
  CarFront,
} from "lucide-react";

const passengerRewards = [
  {
    icon: Gem,
    title: "Economía Circular Fletix",
    description: "Tus viajes te pagan. Cada peso invertido te devuelve valor en puntos canjeables inmediatamente.",
  },
  {
    icon: Gift,
    title: "Privilegios Constantes",
    description: "Canjes directos por viajes sin cargo. Nunca más un viaje vacío de propósito.",
  },
  {
    icon: Crown,
    title: "Estatus VIP Automático",
    description: "Asciende de nivel y obtén vehículos premium, conductores elite y asistencia preferencial 24/7.",
  },
];

const driverRewards = [
  {
    icon: Banknote,
    title: "Rentabilidad Máxima",
    description: "Comisiones justas y bonos multiplicadores. Tu tiempo al volante vale más dinero en tu bolsillo, garantizado.",
  },
  {
    icon: Users,
    title: "Red de Socios",
    description: "Armá tu propia red. Invitá pasajeros y colegas y recibí ingresos pasivos mes a mes por su actividad.",
  },
  {
    icon: CarFront,
    title: "Club de Conductores",
    description: "Descuentos corporativos en combustible, lubricentros y seguros. Cuidamos tu herramienta de trabajo.",
  },
];

export function RewardsSection() {
  const parallaxOffset = useParallax(0.3);
  const { elementReference, isVisible } = useScrollAnimation(0.15);

  return (
    <section id="rewards" className="relative py-28 lg:py-40 bg-gradient-rewards overflow-hidden">
      {/* Heavy Parallax Backgrounds */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ transform: `translateY(${parallaxOffset * 0.8}px)` }}
      >
        <div className="absolute top-1/4 -right-[10%] w-[600px] h-[600px] rounded-full bg-fletix-gold/5 blur-[150px]" />
        <div className="absolute bottom-1/4 -left-[10%] w-[500px] h-[500px] rounded-full bg-fletix-violet/5 blur-[150px]" />
      </div>

      <div ref={elementReference} className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RewardsSectionHeader isVisible={isVisible} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          <RewardsColumn
            title="Para quien elige viajar"
            subtitle="Viajá y acumulá riqueza"
            rewards={passengerRewards}
            gradientClass="from-fletix-emerald to-fletix-cyan"
            badgeClass="bg-fletix-emerald/10 text-fletix-emerald-light border-fletix-emerald/20"
            iconBgClass="bg-fletix-emerald/10"
            iconColorClass="text-fletix-emerald"
            isVisible={isVisible}
            delay={0.2}
          />
          <RewardsColumn
            title="Para quien elige gobernar"
            subtitle="Manejá y multiplicá el capital"
            rewards={driverRewards}
            gradientClass="from-fletix-gold to-fletix-gold-light"
            badgeClass="bg-fletix-gold/10 text-fletix-gold-light border-fletix-gold/20"
            iconBgClass="bg-fletix-gold/10"
            iconColorClass="text-fletix-gold"
            isVisible={isVisible}
            delay={0.4}
          />
        </div>
      </div>
    </section>
  );
}

function RewardsSectionHeader({ isVisible }: { isVisible: boolean }) {
  return (
    <div className={`text-center mb-24 ${isVisible ? "animate-slide-up" : "opacity-0"}`}>
      <p className="text-fletix-gold font-bold text-sm uppercase tracking-[0.2em] mb-4">
        Un modelo disruptivo
      </p>
      <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-6">
        Aquí el beneficio{" "}
        <span className="text-gradient-gold">es mutuo y garantizado</span>
      </h2>
      <p className="mx-auto max-w-3xl text-white/50 text-xl leading-relaxed">
        Rompimos las reglas de las grandes corporaciones. En Fletix la rentabilidad se reparte. 
        Un sistema de economía colaborativa donde cada usuario es dueño de su progreso.
      </p>
    </div>
  );
}

function RewardsColumn({
  title,
  subtitle,
  rewards,
  gradientClass,
  badgeClass,
  iconBgClass,
  iconColorClass,
  isVisible,
  delay,
}: {
  title: string;
  subtitle: string;
  rewards: typeof passengerRewards;
  gradientClass: string;
  badgeClass: string;
  iconBgClass: string;
  iconColorClass: string;
  isVisible: boolean;
  delay: number;
}) {
  return (
    <div
      className={`glass-card rounded-[2rem] p-8 sm:p-12 border-white/5 ${
        isVisible ? "animate-slide-up" : "opacity-0"
      }`}
      style={{ animationDelay: `${delay}s` }}
    >
      <div className="flex items-center gap-4 mb-8">
        <div className={`h-1.5 w-12 rounded-full bg-gradient-to-r ${gradientClass}`} />
        <Badge className={`${badgeClass} text-[10px] uppercase font-extrabold tracking-widest px-3 py-1.5`}>{subtitle}</Badge>
      </div>
      <h3 className="text-3xl sm:text-4xl font-extrabold text-white mb-10 tracking-tight">{title}</h3>
      <div className="space-y-10">
        {rewards.map((reward) => {
          const Icon = reward.icon;
          return (
            <div key={reward.title} className="flex gap-6 group">
              <div
                className={`shrink-0 mt-1 rounded-xl ${iconBgClass} p-3.5 transition-transform duration-700 group-hover:scale-110`}
              >
                <Icon className={`size-6 ${iconColorClass}`} />
              </div>
              <div>
                <h4 className="text-white text-xl font-bold mb-2">{reward.title}</h4>
                <p className="text-white/45 text-base leading-relaxed">
                  {reward.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
