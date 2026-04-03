import { useScrollAnimation, useParallax } from "@/hooks/useScrollAnimation";
import { Badge } from "@/components/ui/badge";
import { AndroidIcon, AppleIcon, WebAppIcon } from "@/components/icons/PlatformIcons";
import { Sparkles, ChevronDown } from "lucide-react";

export function HeroSection() {
  const parallaxOffset = useParallax(0.4);
  const { elementReference, isVisible } = useScrollAnimation(0.1);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-hero"
    >
      {/* Intense Parallax Background Elements */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ transform: `translateY(${parallaxOffset * 0.8}px)` }}
      >
        <div className="absolute top-10 left-[5%] w-96 h-96 rounded-full bg-fletix-emerald/10 blur-[120px] animate-pulse-glow" />
        <div className="absolute top-40 right-[10%] w-[500px] h-[500px] rounded-full bg-fletix-violet/10 blur-[150px] animate-pulse-glow" style={{ animationDelay: "1.5s" }} />
        <div className="absolute bottom-10 left-[20%] w-[400px] h-[400px] rounded-full bg-fletix-cyan/10 blur-[130px] animate-pulse-glow" style={{ animationDelay: "3s" }} />
      </div>

      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)`,
          backgroundSize: "80px 80px",
          transform: `translateY(${parallaxOffset * 0.3}px)`,
        }}
      />

      <div
        ref={elementReference}
        className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-16"
      >
        <div className="text-center flex flex-col items-center">
          {/* Top Badge */}
          <div className={`mb-10 ${isVisible ? "animate-slide-up" : "opacity-0"}`}>
            <Badge className="bg-fletix-emerald/10 text-fletix-emerald-light border-fletix-emerald/20 px-5 py-2 text-sm font-semibold tracking-wide gap-2 uppercase">
              <Sparkles className="size-4" />
              Nacida en Salta para revolucionar el mundo
            </Badge>
          </div>

          {/* Main Heading - Aggressive Sales Pitch */}
          <h1
            className={`text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight leading-[1.05] mb-8 max-w-5xl ${
              isVisible ? "animate-slide-up" : "opacity-0"
            }`}
            style={{ animationDelay: "0.15s" }}
          >
            <span className="text-white">Viajá, manejá,</span>
            <br />
            <span className="text-gradient-primary">y multiplicá tus ganancias.</span>
          </h1>

          {/* Subtitle */}
          <p
            className={`mx-auto max-w-3xl text-xl sm:text-2xl text-white/70 leading-relaxed mb-16 ${
              isVisible ? "animate-slide-up" : "opacity-0"
            }`}
            style={{ animationDelay: "0.3s" }}
          >
            La primera app diseñada con una promesa inquebrantable:{" "}
            <span className="text-white font-semibold">
              hacer que el tiempo en la calle valga muchísimo más.
            </span>{" "}
            Conductores ganan bonos reales y pasajeros obtienen premios en cada kilómetro.
          </p>

          {/* Platform Badges */}
          <div
            className={`flex items-center justify-center gap-8 sm:gap-12 mb-20 ${
              isVisible ? "animate-slide-up" : "opacity-0"
            }`}
            style={{ animationDelay: "0.45s" }}
          >
            <PlatformBadge
              icon={<AndroidIcon className="size-8" />}
              label="Android"
            />
            <PlatformBadge
              icon={<AppleIcon className="size-8" />}
              label="iOS"
            />
            <PlatformBadge
              icon={<WebAppIcon className="size-8" />}
              label="Web"
            />
          </div>

          <div
            className={`animate-bounce text-white/30 ${
              isVisible ? "opacity-100" : "opacity-0"
            }`}
            style={{ animationDelay: "0.8s", transition: "opacity 1s" }}
          >
            <span className="text-sm uppercase tracking-widest font-semibold">Descubrí la revolución</span>
            <ChevronDown className="size-6 mx-auto mt-2" />
          </div>
        </div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-fletix-surface to-transparent" />
    </section>
  );
}

function PlatformBadge({
  icon,
  label,
}: {
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <div className="flex flex-col items-center gap-2 text-white/40">
      {icon}
      <span className="text-sm font-bold tracking-wider uppercase">{label}</span>
    </div>
  );
}
