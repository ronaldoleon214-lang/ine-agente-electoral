import { ArrowDown, Play } from "lucide-react";
import { IneBrandHeader } from "./components/IneBrandHeader";
import { VslPlayer } from "./components/VslPlayer";
import { AgentSimulator } from "./components/AgentSimulator";
import { ElectoralStagesSection } from "./components/ElectoralStagesSection";
import { GuidelinesComplianceSection } from "./components/GuidelinesComplianceSection";
import { ProposalArchitectureSection } from "./components/ProposalArchitectureSection";
import { PilotContactSection } from "./components/PilotContactSection";

export function App() {
  return (
    <div className="min-h-screen bg-white text-[#1D1D1B]">
      <IneBrandHeader />

      <main>
        {/* High-Impact Centered Cinema Hero with VSL */}
        <section
          id="inicio"
          className="relative overflow-hidden bg-[#0F0F0E] pt-10 pb-14 text-white sm:pt-14 sm:pb-16"
        >
          {/* Subtle atmospheric civic backdrop */}
          <img
            src="/images/urnas-mexico.jpg"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-[0.08] grayscale"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0F0F0E]/85 via-[#0F0F0E]/75 to-[#0F0F0E]" />

          {/* Ambient Rosa INE spotlights */}
          <div className="pointer-events-none absolute top-10 left-1/2 h-[360px] w-[720px] -translate-x-1/2 rounded-full bg-[#D5007F]/20 blur-[130px]" />

          <div className="relative mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D5007F]/45 bg-[#D5007F]/15 px-4 py-1 text-xs font-bold uppercase tracking-widest text-[#FF6EC4]">
              Propuesta Tecnológica · Instituto Nacional Electoral
            </span>

            <h1 className="mx-auto mt-5 max-w-4xl font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.75rem] lg:leading-[1.05]">
              Orientación electoral{" "}
              <span className="bg-gradient-to-r from-[#FF47B3] to-[#D5007F] bg-clip-text text-transparent">
                clara e imparcial
              </span>{" "}
              para todo México
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#D1D5DB] sm:text-lg">
              Agente conversacional 24/7 diseñado bajo los lineamientos del INE
              para resolver dudas sobre credencialización, casillas, PREP y
              cada etapa del Proceso Electoral.
            </p>

            {/* Primary CTAs */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#simulador"
                className="inline-flex items-center gap-2 rounded-xl bg-[#D5007F] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#D5007F]/40 transition-all hover:bg-[#A80064]"
              >
                <span>Probar Simulador en Vivo</span>
                <ArrowDown className="h-4 w-4" />
              </a>
              <a
                href="#contacto"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:border-[#FF6EC4] hover:bg-white/10"
              >
                <Play className="h-3.5 w-3.5 text-[#FF6EC4]" />
                <span>Solicitar Piloto</span>
              </a>
            </div>

            {/* Wide Cinema VSL Showcase */}
            <div className="mt-10">
              <VslPlayer />
            </div>

            {/* Executive Trust & Metrics Strip */}
            <div className="mx-auto mt-10 grid max-w-3xl grid-cols-3 divide-x divide-white/10 rounded-2xl border border-white/10 bg-white/[0.03] py-4 backdrop-blur-sm">
              <div className="px-3">
                <p className="font-display text-2xl font-extrabold text-[#FF6EC4] sm:text-3xl">
                  24/7
                </p>
                <p className="mt-0.5 text-xs text-[#9CA3AF]">
                  Atención continua
                </p>
              </div>
              <div className="px-3">
                <p className="font-display text-2xl font-extrabold text-white sm:text-3xl">
                  &lt; 2s
                </p>
                <p className="mt-0.5 text-xs text-[#9CA3AF]">
                  Respuesta LGIPE
                </p>
              </div>
              <div className="px-3">
                <p className="font-display text-2xl font-extrabold text-white sm:text-3xl">
                  300
                </p>
                <p className="mt-0.5 text-xs text-[#9CA3AF]">
                  Distritos cubiertos
                </p>
              </div>
            </div>
          </div>
        </section>

        <AgentSimulator />
        <ElectoralStagesSection />
        <GuidelinesComplianceSection />
        <ProposalArchitectureSection />
        <PilotContactSection />
      </main>

      {/* Institutional Disclaimer Footer */}
      <footer className="border-t border-[#3D3E40] bg-[#1D1D1B] py-8 text-xs text-[#B2B2B2]">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="rounded bg-[#D5007F] px-2.5 py-0.5 font-display text-xs font-extrabold text-white">
              INE
            </span>
            <span>
              Propuesta Tecnológica de Agente Conversacional Electoral ·
              Documento de presentación ejecutiva.
            </span>
          </div>
          <p className="text-[#6E7175]">
            Este sitio es una maqueta de propuesta independiente alineada a los
            lineamientos de identidad del INE. No es un portal oficial del
            organismo.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
