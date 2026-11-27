import { ArrowDown, CheckCircle2 } from "lucide-react";
import { IneBrandHeader } from "./components/IneBrandHeader";
import { HeroVisualMockup } from "./components/HeroVisualMockup";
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
        {/* Hero Section */}
        <section
          id="inicio"
          className="bg-ine-hero relative overflow-hidden pt-8 pb-10 sm:pt-10 sm:pb-12"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <h1 className="font-display text-4xl font-extrabold tracking-tight text-[#1D1D1B] sm:text-5xl lg:text-[3.3rem] lg:leading-[1.06]">
                  Orientación electoral{" "}
                  <span className="text-[#D5007F]">clara e imparcial</span>{" "}
                  para toda la ciudadanía
                </h1>

                <p className="mt-5 max-w-xl border-l-4 border-[#D5007F] pl-4 text-base leading-relaxed text-[#3D3E40] sm:text-lg">
                  Un agente conversacional 24/7 diseñado bajo los lineamientos
                  del INE para resolver dudas sobre credencialización, casillas,
                  PREP y cada etapa del Proceso Electoral.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <a
                    href="#simulador"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#D5007F] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#D5007F]/25 transition-all hover:bg-[#A80064]"
                  >
                    <span>Probar Simulador en Vivo</span>
                    <ArrowDown className="h-4 w-4" />
                  </a>
                  <a
                    href="#contacto"
                    className="inline-flex items-center gap-2 rounded-xl border border-[#1D1D1B] bg-white px-5 py-3.5 text-sm font-semibold text-[#1D1D1B] transition-colors hover:bg-[#1D1D1B] hover:text-white"
                  >
                    <span>Solicitar Piloto</span>
                  </a>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#E5E7EB] pt-5 text-xs font-medium text-[#6E7175]">
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-[#D5007F]" />
                    Sin sesgo partidista
                  </span>
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-[#D5007F]" />
                    Citas directas a LGIPE
                  </span>
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-[#D5007F]" />
                    Web, WhatsApp e INETEL
                  </span>
                </div>
              </div>

              <div className="lg:col-span-6">
                <HeroVisualMockup />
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
