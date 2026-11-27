import { ShieldCheck, ArrowUpRight } from "lucide-react";

export function IneBrandHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#E5E7EB] bg-white/95 backdrop-blur-md">
      {/* Top Rosa INE institutional ribbon */}
      <div className="bg-gradient-to-r from-[#A80064] via-[#D5007F] to-[#A80064] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-2 px-4 py-2 text-center text-[11px] sm:justify-between sm:px-6 sm:text-left sm:text-xs lg:px-8">
          <div className="flex items-center gap-2 font-semibold tracking-wide">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-white" />
            <span>
              PROPUESTA TECNOLÓGICA · INSTITUTO NACIONAL ELECTORAL (INE)
            </span>
          </div>
          <span className="hidden text-white/90 md:inline">
            Identidad Institucional · Pantone 233 C (#D5007F)
          </span>
        </div>
      </div>

      {/* Main navigation */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a href="#inicio" className="group flex items-center gap-3.5">
          {/* Iconic INE-inspired wordmark */}
          <div className="flex h-10 items-center justify-center rounded-lg bg-[#1D1D1B] px-3.5 text-white shadow-xs transition-all group-hover:bg-[#2B2B28]">
            <span className="font-display text-lg font-extrabold tracking-tight text-white">
              INE
            </span>
            <span className="mx-2 h-4 w-0.5 rounded-full bg-[#D5007F]" />
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#FF6EC4]">
              IA
            </span>
          </div>
          <div className="hidden sm:block">
            <p className="font-display text-sm font-bold leading-tight text-[#1D1D1B]">
              Asistente Ciudadano Electoral
            </p>
            <p className="text-xs text-[#6E7175]">
              Orientación Digital del Proceso Electoral 24/7
            </p>
          </div>
        </a>

        <nav className="hidden items-center gap-7 text-sm font-medium text-[#3D3E40] lg:flex">
          <a
            href="#simulador"
            className="transition-colors hover:text-[#D5007F]"
          >
            Simulador
          </a>
          <a href="#etapas" className="transition-colors hover:text-[#D5007F]">
            Etapas del Proceso
          </a>
          <a
            href="#lineamientos"
            className="transition-colors hover:text-[#D5007F]"
          >
            Lineamientos e Identidad
          </a>
          <a
            href="#arquitectura"
            className="transition-colors hover:text-[#D5007F]"
          >
            Arquitectura
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#simulador"
            className="hidden rounded-lg border border-[#F5C2E0] bg-[#FDF2F8] px-3.5 py-2 text-xs font-semibold text-[#A80064] transition-colors hover:bg-[#FCE7F3] sm:inline-flex"
          >
            Probar Agente
          </a>
          <a
            href="#contacto"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#D5007F] px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#A80064]"
          >
            <span>Solicitar Piloto</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </header>
  );
}
