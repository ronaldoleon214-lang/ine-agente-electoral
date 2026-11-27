import { useState } from "react";
import { Search, ArrowRight } from "lucide-react";
import { IneBrandHeader } from "./components/IneBrandHeader";
import { VslPlayer } from "./components/VslPlayer";
import { AgentSimulator } from "./components/AgentSimulator";
import { ElectoralStagesSection } from "./components/ElectoralStagesSection";
import { GuidelinesComplianceSection } from "./components/GuidelinesComplianceSection";
import { ProposalArchitectureSection } from "./components/ProposalArchitectureSection";
import { PilotContactSection } from "./components/PilotContactSection";

const HERO_QUICK_PROMPTS = [
  "¿Cómo tramito mi Credencial?",
  "¿Dónde ubico mi casilla?",
  "Diferencia entre PREP y Cómputos"
];

export function App() {
  const [heroQuery, setHeroQuery] = useState("");
  const [dispatchedQuery, setDispatchedQuery] = useState<{
    text: string;
    id: number;
  } | null>(null);

  const launchQueryInSimulator = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setDispatchedQuery({ text: trimmed, id: Date.now() });
    setHeroQuery("");
    document
      .getElementById("simulador")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-white text-[#1D1D1B]">
      <IneBrandHeader />

      <main>
        {/* Flagship INE Interactive Hero */}
        <section
          id="inicio"
          className="relative overflow-hidden bg-[#121211] py-8 text-white sm:py-10 lg:py-12"
        >
          {/* Large full-bleed background photograph */}
          <img
            src="/images/jornada-electoral.jpg"
            alt="Casilla electoral y urna de votación en México"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-45"
          />
          {/* Clean dark scrim */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#121211]/95 via-[#121211]/80 to-[#121211]/55" />
          {/* Architectural Rosa INE bottom accent line */}
          <div className="pointer-events-none absolute right-0 bottom-0 left-0 h-1 bg-gradient-to-r from-[#D5007F] via-[#FF47B3] to-[#D5007F]" />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <h1 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.06]">
                  Tu guía oficial para cada etapa del{" "}
                  <span className="text-[#FF47B3] underline decoration-[#D5007F] decoration-4 underline-offset-8">
                    Proceso Electoral
                  </span>
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-[#E5E7EB]">
                  Orientación ciudadana 24/7 con certeza normativa (LGIPE),
                  lenguaje claro e imparcialidad absoluta en Web, WhatsApp e
                  INETEL.
                </p>

                {/* Interactive Instant Search Bar directly in Hero */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    launchQueryInSimulator(heroQuery);
                  }}
                  className="mt-6 flex items-center overflow-hidden rounded-2xl border border-white/20 bg-white p-1.5 shadow-2xl shadow-black/40"
                >
                  <div className="flex flex-1 items-center gap-2.5 px-3">
                    <Search className="h-4 w-4 shrink-0 text-[#D5007F]" />
                    <input
                      type="text"
                      value={heroQuery}
                      onChange={(e) => setHeroQuery(e.target.value)}
                      placeholder="Pregunta sobre credencial, casillas, PREP..."
                      className="w-full bg-transparent py-2 text-sm text-[#1D1D1B] placeholder:text-[#6E7175] focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#D5007F] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#A80064]"
                  >
                    <span>Consultar</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>

                {/* Instant clickable prompt chips */}
                <div className="mt-3.5 flex flex-wrap items-center gap-2">
                  {HERO_QUICK_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => launchQueryInSimulator(prompt)}
                      className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-[#F3F4F6] backdrop-blur-sm transition-colors hover:border-[#FF6EC4] hover:bg-[#D5007F] hover:text-white"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>

                {/* Compact executive metrics */}
                <div className="mt-7 flex items-center gap-8 border-t border-white/15 pt-5 text-sm">
                  <div>
                    <span className="font-display text-2xl font-extrabold text-[#FF6EC4]">
                      24/7
                    </span>
                    <p className="text-xs text-[#D1D5DB]">Atención continua</p>
                  </div>
                  <div>
                    <span className="font-display text-2xl font-extrabold text-white">
                      &lt; 2s
                    </span>
                    <p className="text-xs text-[#D1D5DB]">Respuesta LGIPE</p>
                  </div>
                  <div>
                    <span className="font-display text-2xl font-extrabold text-white">
                      0%
                    </span>
                    <p className="text-xs text-[#D1D5DB]">Sesgo partidista</p>
                  </div>
                </div>
              </div>

              {/* Right Column: Compact VSL Player fitting 100% above the fold */}
              <div className="lg:col-span-6">
                <VslPlayer />
              </div>
            </div>
          </div>
        </section>

        <AgentSimulator externalQuery={dispatchedQuery} />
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
