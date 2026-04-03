import { FletixLogo } from "@/components/icons/FletixLogo";
import { ArgentinaFlag } from "@/components/icons/PlatformIcons";
import { MapPin } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export function FooterSection() {
  const { elementReference, isVisible } = useScrollAnimation(0.1);

  return (
    <footer id="footer" className="relative bg-black border-t border-white/5 pt-28 pb-16">
      <div 
        ref={elementReference}
        className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center ${isVisible ? "animate-slide-up" : "opacity-0"}`}
      >
        <div className="flex justify-center mb-10">
          <FletixLogo className="h-12 w-auto" />
        </div>
        
        <p className="text-white/40 text-lg leading-relaxed max-w-2xl mx-auto mb-16 font-light">
          Redefiniendo el estándar global desde el norte argentino. 
          Alta tecnología, seguridad biométrica y la economía colaborativa en su forma más pura.
        </p>

        <div className="flex justify-center mb-20">
          <OriginBadge />
        </div>

        <div className="flex flex-col items-center justify-center gap-4">
          <div className="w-24 h-[1px] bg-white/10 mb-6" />
          <p className="text-white/20 text-sm tracking-widest uppercase font-semibold">
            © {new Date().getFullYear()} Fletix Mobility. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}

function OriginBadge() {
  return (
    <div className="inline-flex items-center gap-4 glass-card rounded-[2rem] px-6 py-4 border-white/5">
      <ArgentinaFlag className="w-8 h-5 rounded-sm shadow-lg shadow-black/50" />
      <div className="flex flex-col text-left">
        <span className="text-white/90 text-sm font-bold tracking-wider uppercase leading-tight">
          Ingeniería Argentina
        </span>
        <span className="text-fletix-emerald-light text-xs flex items-center gap-1.5 mt-1 font-medium">
          <MapPin className="size-3" /> Creado en Salta
        </span>
      </div>
    </div>
  );
}
