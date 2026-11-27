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
        {/* Full-Bleed Background Image Hero with VSL */}
        <section
          id="inicio"
          className="relative overflow-hidden bg-[#0F0F0E] py-12 text-white sm:py-16 lg:py-20"
        >
          {/* Large full-bleed background photograph */}
          <img
            src="/images/urnas-mexico.jpg"
            alt="Jornada electoral ciudadana en México"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-50"
          />
          {/* Cinematic directional gradient scrim so text pops and photo remains clearly visible */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0F0F0E]/95 via-[#0F0F0E]/80 to-[#0F0F0E]/45" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F0F0E] via-transparent to-[#0F0F0E]/40" />

          {/* Subtle Rosa INE glow */}
          <div className="pointer-events-none absolute -top-16 right-1/4 h-[340px] w-[480px] rounded-full bg-[#D5007F]/25 blur-[120px]" />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#D5007F]/50 bg-[#D5007F]/20 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#FF6EC4] backdrop-blur-sm">
                  Propuesta Tecnológica · INE
                </span>

                <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.06]">
                  Orientación electoral{" "}
                  <span className="text-[#FF47B3]">clara e imparcial</span>{" "}
                  para todo México
                </h1>

                <p className="mt-5 border-l-4 border-[#D5007F] pl-4 text-base leading-relaxed text-[#E5E7EB]">
                  Agente conversacional 24/7 diseñado bajo los lineamientos del
                  INE para resolver dudas sobre credencialización, casillas,
                  PREP y cada etapa del Proceso Electoral.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <a
                    href="#simulador"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#D5007F] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#D5007F]/40 transition-all hover:bg-[#A80064]"
                  >
                    <span>Probar Simulador en Vivo</span>
                    <ArrowDown className="h-4 w-4" />
                  </a>
                  <a
                    href="#contacto"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-black/40 px-5 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:border-[#FF6EC4] hover:bg-black/60"
                  >
                    <Play className="h-3.5 w-3.5 text-[#FF6EC4]" />
                    <span>Solicitar Piloto</span>
                  </a>
                </div>

                <div className="mt-8 grid grid-cols-3 gap-4 border-t border-white/15 pt-5">
                  <div>
                    <p className="font-display text-2xl font-extrabold text-[#FF6EC4]">
                      24/7
                    </p>
                    <p className="mt-0.5 text-xs text-[#D1D5DB]">
                      Atención continua
                    </p>
                  </div>
                  <div>
                    <p className="font-display text-2xl font-extrabold text-white">
                      &lt; 2s
                    </p>
                    <p className="mt-0.5 text-xs text-[#D1D5DB]">
                      Respuesta LGIPE
                    </p>
                  </div>
                  <div>
                    <p className="font-display text-2xl font-extrabold text-white">
                      300
                    </p>
                    <p className="mt-0.5 text-xs text-[#D1D5DB]">
                      Distritos cubiertos
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <VslPlayer />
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
