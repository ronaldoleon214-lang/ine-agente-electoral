import { IneBrandHeader } from "./components/IneBrandHeader";
import { VslPlayer } from "./components/VslPlayer";
import { ElectoralStagesSection } from "./components/ElectoralStagesSection";
import { GuidelinesComplianceSection } from "./components/GuidelinesComplianceSection";
import { ProposalArchitectureSection } from "./components/ProposalArchitectureSection";
import { PilotContactSection } from "./components/PilotContactSection";
import { ArrowDown, Play } from "lucide-react";

export function App() {
  const openLiveChat = () => {
    const win = window as unknown as {
      leadconnector?: { chatWidget?: { openWidget?: () => void } };
    };
    if (win.leadconnector?.chatWidget?.openWidget) {
      win.leadconnector.chatWidget.openWidget();
      return;
    }
    const widget = document.querySelector("chat-widget");
    const btn = widget?.shadowRoot?.querySelector("button");
    if (btn) {
      btn.click();
    } else {
      document.getElementById("etapas")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#1D1D1B]">
      <IneBrandHeader onOpenChat={openLiveChat} />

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
              <div className="text-center lg:col-span-6 lg:text-left">
                <h1 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.06]">
                  Tu guía oficial para cada etapa del{" "}
                  <span className="text-[#FF47B3] underline decoration-[#D5007F] decoration-4 underline-offset-8">
                    Proceso Electoral
                  </span>
                </h1>

                <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[#E5E7EB] sm:text-base lg:mx-0">
                  Orientación ciudadana 24/7 con certeza normativa (LGIPE),
                  lenguaje claro e imparcialidad absoluta en Web, WhatsApp e
                  INETEL.
                </p>

                <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5 lg:justify-start">
                  <button
                    type="button"
                    onClick={openLiveChat}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#D5007F] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#D5007F]/40 transition-all hover:bg-[#A80064]"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                    <span>Hablar con el Agente en Vivo</span>
                  </button>
                  <a
                    href="#etapas"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-black/40 px-5 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:border-[#FF6EC4] hover:bg-black/60"
                  >
                    <span>Explorar Etapas</span>
                    <ArrowDown className="h-4 w-4" />
                  </a>
                </div>

                {/* Compact executive metrics */}
                <div className="mt-7 grid grid-cols-3 gap-4 border-t border-white/15 pt-5 text-center lg:flex lg:items-center lg:gap-8 lg:text-left">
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

        <ElectoralStagesSection />
        <GuidelinesComplianceSection />
        <ProposalArchitectureSection />
        <PilotContactSection />
      </main>

      {/* Institutional Disclaimer Footer */}
      <footer className="border-t border-[#3D3E40] bg-[#1D1D1B] py-8 text-center text-xs text-[#B2B2B2] sm:text-left">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="flex flex-col items-center gap-2 sm:flex-row sm:gap-3">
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
