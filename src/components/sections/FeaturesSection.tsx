import { useScrollAnimation, useParallax } from "@/hooks/useScrollAnimation";
import { Card, CardContent } from "@/components/ui/card";
import {
  ShieldCheck,
  Zap,
  Gem,
  MapPin,
  Clock,
  Wallet,
} from "lucide-react";

const featuresList = [
  {
    icon: ShieldCheck,
    title: "Seguridad Inquebrantable",
    description:
      "Tus viajes protegidos por un sistema de validación facial y escaneo de identidad. Viajá y trabajá sin jamás dudar.",
    gradient: "from-fletix-emerald to-fletix-cyan",
    iconColor: "text-fletix-emerald",
  },
  {
    icon: Gem,
    title: "Eco-Recompensas de Lujo",
    description:
      "La única app que transforma tus recorridos en capital. Beneficios de primer nivel cada vez que subís al auto.",
    gradient: "from-fletix-gold to-fletix-gold-light",
    iconColor: "text-fletix-gold",
  },
  {
    icon: Zap,
    title: "Inteligencia Artificial Pura",
    description:
      "Nuestro motor neuronal previene atascos, calcula tarifas justas al milisegundo y te conecta instantáneamente.",
    gradient: "from-fletix-violet to-fletix-violet-light",
    iconColor: "text-fletix-violet",
  },
  {
    icon: MapPin,
    title: "Expertos en Salta",
    description:
      "Diseñada por salteños para entender nuestras calles. El ecosistema local más robusto del norte argentino.",
    gradient: "from-fletix-emerald-light to-fletix-emerald-dark",
    iconColor: "text-fletix-emerald-light",
  },
  {
    icon: Clock,
    title: "Tiempo es Oro",
    description:
      "Olvidate de esperar. Flota de conductores de primer nivel listos para recogerte en tiempo récord y con clase.",
    gradient: "from-fletix-cyan to-fletix-violet",
    iconColor: "text-fletix-cyan",
  },
  {
    icon: Wallet,
    title: "Finanzas Liquidas",
    description:
      "Elegí pagar o cobrar como quieras. Efectivo, tarjetas, transferencias, billeteras virtuales, todo sin tarifas ocultas.",
    gradient: "from-fletix-gold-light to-fletix-gold",
    iconColor: "text-fletix-gold-light",
  },
];

export function FeaturesSection() {
  const parallaxOffset = useParallax(0.2);
  const { elementReference, isVisible } = useScrollAnimation(0.1);

  return (
    <section id="features" className="relative py-28 lg:py-40 bg-gradient-section overflow-hidden">
      {/* Background Parallax */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ transform: `translateY(${parallaxOffset * 0.5}px)` }}
      >
        <div className="absolute top-1/4 right-[2%] w-64 h-64 rounded-full bg-fletix-emerald/5 blur-[100px]" />
        <div className="absolute bottom-1/4 left-[2%] w-72 h-72 rounded-full bg-fletix-cyan/5 blur-[120px]" />
      </div>

      <div ref={elementReference} className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader isVisible={isVisible} />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuresList.map((feature, index) => (
            <FeatureCard
              key={feature.title}
              feature={feature}
              index={index}
              isVisible={isVisible}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function SectionHeader({ isVisible }: { isVisible: boolean }) {
  return (
    <div className={`text-center mb-20 ${isVisible ? "animate-slide-up" : "opacity-0"}`}>
      <p className="text-fletix-emerald font-bold text-sm uppercase tracking-[0.2em] mb-4">
        Un estándar superior
      </p>
      <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-6">
        No es solo moverse,{" "}
        <span className="text-gradient-primary">es evolucionar</span>
      </h2>
      <p className="mx-auto max-w-3xl text-white/50 text-xl leading-relaxed">
        Creamos la infraestructura de transporte privado más avanzada y justa del mercado.
        Una experiencia premium donde la tecnología se rinde a tus pies.
      </p>
    </div>
  );
}

function FeatureCard({
  feature,
  index,
  isVisible,
}: {
  feature: (typeof featuresList)[number];
  index: number;
  isVisible: boolean;
}) {
  const Icon = feature.icon;

  return (
    <Card
      className={`glass-card border-white/5 hover:border-white/10 transition-all duration-700 hover:-translate-y-2 group ${
        isVisible ? "animate-slide-up" : "opacity-0"
      }`}
      style={{ animationDelay: `${index * 0.15}s` }}
    >
      <CardContent className="p-8">
        <div
          className={`mb-6 inline-flex items-center justify-center rounded-2xl bg-gradient-to-br ${feature.gradient} p-[1px]`}
        >
          <div className="rounded-[15px] bg-fletix-surface-secondary p-3.5 group-hover:bg-fletix-surface transition-colors duration-500">
            <Icon className={`size-6 ${feature.iconColor}`} />
          </div>
        </div>
        <h3 className="text-xl font-bold text-white mb-3 group-hover:text-fletix-emerald-light transition-colors duration-500">
          {feature.title}
        </h3>
        <p className="text-white/50 text-base leading-relaxed">
          {feature.description}
        </p>
      </CardContent>
    </Card>
  );
}
