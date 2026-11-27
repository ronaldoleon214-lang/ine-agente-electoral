import { MapPin, CheckCircle2, ShieldCheck, Clock } from "lucide-react";

export function HeroVisualMockup() {
  return (
    <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
      {/* Main editorial visual frame */}
      <div className="relative overflow-hidden rounded-3xl border border-[#E5E7EB] bg-[#1D1D1B] shadow-2xl shadow-black/15">
        {/* Clean civic photography */}
        <div className="relative aspect-[16/10] w-full overflow-hidden">
          <img
            src="/images/hero-ciudadania.jpg"
            alt="Ciudadanía consultando orientación electoral en módulo digital"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1D1D1B] via-[#1D1D1B]/20 to-transparent" />

          {/* Single clean floating live query card */}
          <div className="absolute right-5 bottom-5 left-5 rounded-2xl border border-white/15 bg-white/95 p-4 shadow-xl backdrop-blur-md">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#D5007F] font-display text-xs font-extrabold text-white shadow-sm">
                  INE
                </div>
                <div>
                  <p className="text-sm font-bold text-[#1D1D1B]">
                    “¿Dónde me toca votar este domingo?”
                  </p>
                  <p className="mt-0.5 text-xs text-[#6E7175]">
                    Casilla Básica · Sección 0412 · 08:00 a 18:00 h
                  </p>
                </div>
              </div>
              <a
                href="#simulador"
                className="hidden shrink-0 items-center gap-1.5 rounded-xl bg-[#1D1D1B] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#D5007F] sm:inline-flex"
              >
                <MapPin className="h-3.5 w-3.5 text-[#FF6EC4]" />
                <span>Probar</span>
              </a>
            </div>
          </div>
        </div>

        {/* Clean dark KPI bar */}
        <div className="grid grid-cols-3 divide-x divide-[#2E2E2B] bg-[#1D1D1B] py-4 text-white">
          <div className="px-4 text-center">
            <div className="flex items-center justify-center gap-1.5 text-base font-extrabold text-[#FF6EC4]">
              <Clock className="h-4 w-4" />
              <span>&lt; 2s</span>
            </div>
            <p className="mt-0.5 text-xs text-[#B2B2B2]">Respuesta</p>
          </div>
          <div className="px-4 text-center">
            <div className="flex items-center justify-center gap-1.5 text-base font-extrabold text-white">
              <ShieldCheck className="h-4 w-4 text-[#FF6EC4]" />
              <span>0%</span>
            </div>
            <p className="mt-0.5 text-xs text-[#B2B2B2]">Sesgo político</p>
          </div>
          <div className="px-4 text-center">
            <div className="flex items-center justify-center gap-1.5 text-base font-extrabold text-white">
              <CheckCircle2 className="h-4 w-4 text-[#FF6EC4]" />
              <span>100%</span>
            </div>
            <p className="mt-0.5 text-xs text-[#B2B2B2]">Base LGIPE</p>
          </div>
        </div>
      </div>
    </div>
  );
}
