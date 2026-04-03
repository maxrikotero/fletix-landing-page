import { useScrollAnimation, useParallax } from "@/hooks/useScrollAnimation";
import { Badge } from "@/components/ui/badge";
import {
  AndroidIcon,
  AppleIcon,
  WebAppIcon,
} from "@/components/icons/PlatformIcons";

const platformCards = [
  {
    icon: AndroidIcon,
    name: "Android",
    type: "Dispositivo",
    gradient: "from-[#34A853] to-[#0F9D58]",
  },
  {
    icon: AppleIcon,
    name: "iOS",
    type: "Dispositivo",
    gradient: "from-white/90 to-white/70",
  },
  {
    icon: WebAppIcon,
    name: "Web",
    type: "Navegador",
    gradient: "from-fletix-cyan to-fletix-emerald",
  },
];

export function DownloadSection() {
  const parallaxOffset = useParallax(0.25);
  const { elementReference, isVisible } = useScrollAnimation(0.1);

  return (
    <section
      id="download"
      className="relative py-32 lg:py-48 bg-gradient-cta overflow-hidden border-t border-white/5"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ transform: `translateY(${parallaxOffset * 0.4}px)` }}
      >
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-fletix-emerald/10 blur-[200px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-fletix-cyan/10 blur-[150px]" />
      </div>

      <div
        ref={elementReference}
        className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center"
      >
        <Badge className="bg-fletix-emerald/10 text-fletix-emerald-light border-fletix-emerald/20 px-6 py-2 text-sm font-bold uppercase tracking-[0.2em] mb-10">
          Lanzamiento inminente
        </Badge>
        
        <h2 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white mb-8 tracking-tight">
          El inicio de{" "}
          <span className="text-gradient-primary">una nueva era</span>
        </h2>
        
        <p className="mx-auto max-w-2xl text-white/50 text-2xl mb-20 leading-relaxed font-light">
          Prepárate para la descarga global. El motor está encendido, la infraestructura lista y Salta está preparada para exportar el futuro.
        </p>

        <div className="flex flex-wrap justify-center gap-8 sm:gap-12">
          {platformCards.map((card, index) => (
            <PlatformVisualBadge
              key={card.name}
              card={card}
              index={index}
              isVisible={isVisible}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function PlatformVisualBadge({
  card,
  index,
  isVisible,
}: {
  card: (typeof platformCards)[number];
  index: number;
  isVisible: boolean;
}) {
  const Icon = card.icon;

  return (
    <div
      className={`flex flex-col items-center ${
        isVisible ? "animate-scale-in" : "opacity-0"
      }`}
      style={{ animationDelay: `${0.3 + index * 0.15}s` }}
    >
      <div className={`rounded-[2rem] bg-gradient-to-br ${card.gradient} p-[1px] mb-6 shadow-2xl`}>
        <div className="rounded-[1.95rem] bg-fletix-surface p-6">
          <Icon className="size-16 text-white opacity-90" />
        </div>
      </div>
      <h3 className="text-white font-bold text-2xl mb-1">{card.name}</h3>
      <p className="text-white/30 text-sm tracking-widest uppercase font-semibold">{card.type}</p>
    </div>
  );
}
