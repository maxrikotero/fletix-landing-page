import { useScrollAnimation, useParallax } from "@/hooks/useScrollAnimation";
import { Zap, ShieldCheck, Compass, Sparkles } from "lucide-react";

const steps = [
  {
    step: "I",
    icon: Compass,
    title: "Conexión Instántanea",
    description:
      "Nuestra IA calcula tu ruta y tarifa ideal en nanosegundos, desplegando al conductor de élite más cercano a tu ubicación.",
    color: "text-fletix-emerald",
    borderColor: "border-fletix-emerald/30",
    bgColor: "bg-fletix-emerald/10",
    glowColor: "shadow-fletix-emerald/20",
  },
  {
    step: "II",
    icon: ShieldCheck,
    title: "Validación de Prestigio",
    description:
      "Perfiles rigurosamente verificados. Conoce la biometría, las insignias y la trayectoria estelar de quien te acompaña.",
    color: "text-fletix-cyan",
    borderColor: "border-fletix-cyan/30",
    bgColor: "bg-fletix-cyan/10",
    glowColor: "shadow-fletix-cyan/20",
  },
  {
    step: "III",
    icon: Zap,
    title: "Tránsito Inteligente",
    description:
      "Rutas optimizadas dinámicamente. Disfruta de un traslado fluido, monitoreado encriptadamente desde nuestro centro maestro.",
    color: "text-fletix-violet",
    borderColor: "border-fletix-violet/30",
    bgColor: "bg-fletix-violet/10",
    glowColor: "shadow-fletix-violet/20",
  },
  {
    step: "IV",
    icon: Sparkles,
    title: "Capitalización del Viaje",
    description:
      "Apenas tocas tu destino, tu cuenta se capitaliza. Finanzas instantáneas para conductores y recompensas perpetuas para pasajeros.",
    color: "text-fletix-gold",
    borderColor: "border-fletix-gold/30",
    bgColor: "bg-fletix-gold/10",
    glowColor: "shadow-fletix-gold/20",
  },
];

export function HowItWorksSection() {
  const parallaxOffset = useParallax(0.35);
  const { elementReference, isVisible } = useScrollAnimation(0.1);

  return (
    <section id="how-it-works" className="relative py-28 lg:py-40 bg-gradient-section overflow-hidden">
      {/* Dynamic Parallax Background Line */}
      <div
        className="absolute inset-0 pointer-events-none flex justify-center opacity-20"
        style={{ transform: `translateY(${parallaxOffset * 0.6}px)` }}
      >
        <div className="w-[1px] h-full bg-gradient-to-b from-transparent via-white to-transparent" />
      </div>

      <div ref={elementReference} className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <HowItWorksSectionHeader isVisible={isVisible} />

        <div className="relative mt-20">
          <div className="space-y-16 lg:space-y-24">
            {steps.map((step, index) => (
              <StepCard
                key={step.step}
                step={step}
                index={index}
                isVisible={isVisible}
                isEven={index % 2 === 0}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function HowItWorksSectionHeader({ isVisible }: { isVisible: boolean }) {
  return (
    <div className={`text-center mb-16 ${isVisible ? "animate-slide-up" : "opacity-0"}`}>
      <p className="text-fletix-violet font-bold text-sm uppercase tracking-[0.2em] mb-4">
        Arquitectura del servicio
      </p>
      <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-6">
        Fricción cero.{" "}
        <span className="text-gradient-violet">Mecánica perfecta.</span>
      </h2>
      <p className="mx-auto max-w-3xl text-white/50 text-xl leading-relaxed">
        El viaje es apenas una excusa. Nuestro algoritmo orquesta una sinfonía logística 
        donde cada etapa está pulida hasta rozar la perfección.
      </p>
    </div>
  );
}

function StepCard({
  step,
  index,
  isVisible,
  isEven,
}: {
  step: (typeof steps)[number];
  index: number;
  isVisible: boolean;
  isEven: boolean;
}) {
  const Icon = step.icon;

  return (
    <div
      className={`relative flex flex-col lg:flex-row items-center gap-8 lg:gap-16 ${
        isEven ? "" : "lg:flex-row-reverse"
      } ${isVisible ? "animate-slide-up" : "opacity-0"}`}
      style={{ animationDelay: `${index * 0.2}s` }}
    >
      <div className={`flex-1 w-full ${isEven ? "lg:text-right" : "lg:text-left"}`}>
        <div
          className={`glass-card rounded-[2rem] p-8 inline-block max-w-[500px] border-white/5 ${isEven ? "lg:ml-auto" : ""}`}
        >
          <span className={`text-5xl font-black ${step.color} opacity-20 block mb-2`}>
            {step.step}
          </span>
          <h3 className="text-2xl font-bold text-white mb-4">
            {step.title}
          </h3>
          <p className="text-white/50 text-base leading-relaxed">
            {step.description}
          </p>
        </div>
      </div>

      <div className="shrink-0 relative z-10">
        <div
          className={`rounded-2xl ${step.bgColor} ${step.borderColor} border border-white/10 p-5 shadow-2xl ${step.glowColor} backdrop-blur-md`}
        >
          <Icon className={`size-8 ${step.color}`} />
        </div>
      </div>

      <div className="hidden lg:block flex-1" />
    </div>
  );
}
