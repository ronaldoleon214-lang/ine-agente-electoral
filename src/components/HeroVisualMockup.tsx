import { MapPin, CheckCircle2, ShieldCheck, Clock } from "lucide-react";

export function HeroVisualMockup() {
  return (
    <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
      {/* Subtle Rosa INE ambient glow */}
      <div className="pointer-events-none absolute -inset-3 rounded-3xl bg-gradient-to-tr from-[#D5007F]/12 via-transparent to-[#1D1D1B]/5 blur-xl" />

      {/* Main visual card */}
      <div className="relative overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-2xl shadow-black/10">
        {/* Civic photography */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#1D1D1B]">
          <img
            src="/images/hero-ciudadania.jpg"
            alt="Ciudadanía consultando orientación electoral en módulo digital"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1D1D1B]/85 via-[#1D1D1B]/15 to-transparent" />

          {/* Top badges */}
          <div className="absolute top-3.5 right-3.5 left-3.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 rounded-full bg-[#1D1D1B]/85 px-3 py-1.5 text-[11px] font-semibold text-white backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span>Asistente Electoral · 24/7</span>
            </div>
            <span className="rounded-full bg-[#D5007F] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-sm">
              300 Distritos
            </span>
          </div>

          {/* Floating live query card */}
          <div className="absolute right-4 bottom-4 left-4 rounded-xl border border-white/20 bg-white/95 p-3.5 shadow-lg backdrop-blur-md">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#D5007F] font-display text-xs font-extrabold text-white">
                  INE
                </div>
                <div>
                  <p className="text-xs font-bold text-[#1D1D1B]">
                    “¿Dónde me toca votar este domingo?”
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#6E7175]">
                    Casilla Básica · Sección 0412 · 08:00 a 18:00 h
                  </p>
                </div>
              </div>
              <a
                href="#simulador"
                className="hidden shrink-0 items-center gap-1 rounded-lg bg-[#1D1D1B] px-3 py-1.5 text-[11px] font-semibold text-white transition-colors hover:bg-[#D5007F] sm:inline-flex"
              >
                <MapPin className="h-3 w-3 text-[#FF6EC4]" />
                <span>Ver demo</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom dark KPI bar */}
        <div className="grid grid-cols-3 divide-x divide-[#2E2E2B] bg-[#1D1D1B] py-3.5 text-white">
          <div className="px-3 text-center">
            <div className="flex items-center justify-center gap-1.5 text-sm font-extrabold text-[#FF6EC4]">
              <Clock className="h-3.5 w-3.5" />
              <span>&lt; 2s</span>
            </div>
            <p className="mt-0.5 text-[11px] text-[#D1D5DB]">
              Tiempo de respuesta
            </p>
          </div>
          <div className="px-3 text-center">
            <div className="flex items-center justify-center gap-1.5 text-sm font-extrabold text-white">
              <ShieldCheck className="h-3.5 w-3.5 text-[#FF6EC4]" />
              <span>0%</span>
            </div>
            <p className="mt-0.5 text-[11px] text-[#D1D5DB]">Sesgo político</p>
          </div>
          <div className="px-3 text-center">
            <div className="flex items-center justify-center gap-1.5 text-sm font-extrabold text-white">
              <CheckCircle2 className="h-3.5 w-3.5 text-[#FF6EC4]" />
              <span>100%</span>
            </div>
            <p className="mt-0.5 text-[11px] text-[#D1D5DB]">Base LGIPE</p>
          </div>
        </div>
      </div>
    </div>
  );
}
