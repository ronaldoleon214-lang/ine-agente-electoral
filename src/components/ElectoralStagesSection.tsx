import { useState } from "react";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { ELECTORAL_STAGES } from "../data/electoralKnowledge";

const STAGE_IMAGES = [
  "/images/hero-ciudadania.jpg",
  "/images/votacion-ciudadana.jpg",
  "/images/jornada-electoral.jpg",
  "/images/casilla-accesible.jpg"
];

export function ElectoralStagesSection() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const current = ELECTORAL_STAGES[selectedIndex];
  const currentImage = STAGE_IMAGES[selectedIndex] ?? "/images/jornada-electoral.jpg";

  return (
    <section id="etapas" className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 text-center md:flex-row md:items-end md:text-left">
          <div className="mx-auto max-w-2xl md:mx-0">
            <p className="text-xs font-bold uppercase tracking-widest text-[#D5007F]">
              Ciclo Electoral Completo · LGIPE
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#1D1D1B] sm:text-4xl">
              Un agente que acompaña cada etapa
            </h2>
          </div>
          <p className="mx-auto max-w-md text-sm leading-relaxed text-[#6E7175] md:mx-0">
            El conocimiento del asistente se adapta automáticamente al calendario
            electoral desde la preparación hasta la calificación.
          </p>
        </div>

        {/* Sleek horizontal stage selector */}
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {ELECTORAL_STAGES.map((stage, idx) => {
            const active = idx === selectedIndex;
            return (
              <button
                key={stage.number}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className={`group flex flex-col justify-between rounded-2xl border p-5 text-left transition-all ${
                  active
                    ? "border-[#D5007F] bg-[#D5007F] text-white shadow-lg shadow-[#D5007F]/20"
                    : "border-[#E5E7EB] bg-[#F9FAFB] text-[#1D1D1B] hover:border-[#F5C2E0] hover:bg-[#FDF2F8]"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`font-mono text-xs font-bold ${
                      active ? "text-white/90" : "text-[#D5007F]"
                    }`}
                  >
                    {stage.number}
                  </span>
                  <ArrowRight
                    className={`h-4 w-4 transition-transform ${
                      active
                        ? "translate-x-0.5 text-white"
                        : "text-[#B2B2B2] group-hover:translate-x-0.5 group-hover:text-[#D5007F]"
                    }`}
                  />
                </div>
                <div className="mt-4">
                  <h3 className="font-display text-base font-bold leading-snug">
                    {stage.title}
                  </h3>
                  <p
                    className={`mt-1 text-xs ${
                      active ? "text-white/85" : "text-[#6E7175]"
                    }`}
                  >
                    {stage.period}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Dark high-contrast editorial stage showcase */}
        <div className="mt-6 overflow-hidden rounded-3xl bg-[#1D1D1B] text-white shadow-xl">
          <div className="grid lg:grid-cols-12">
            <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-7">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-[#3D3E40] bg-[#2B2B28] px-3 py-1 text-xs font-semibold text-[#FF6EC4]">
                  <span>Etapa {current.number}</span>
                  <span className="text-[#6E7175]">•</span>
                  <span className="text-[#E5E7EB]">{current.period}</span>
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl">
                  {current.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#D1D5DB] sm:text-base">
                  {current.summary}
                </p>

                <ul className="mt-6 space-y-3">
                  {current.agentCapabilities.map((cap) => (
                    <li key={cap} className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6EC4]" />
                      <span className="text-sm leading-relaxed text-[#F3F4F6]">
                        {cap}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap gap-2 border-t border-[#2E2E2B] pt-5">
                {current.keyTopics.map((topic) => (
                  <span
                    key={topic}
                    className="rounded-lg bg-[#2B2B28] px-3 py-1.5 text-xs font-semibold text-[#E5E7EB]"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative min-h-[280px] lg:col-span-5">
              <img
                src={currentImage}
                alt={current.title}
                className="h-full w-full object-cover object-center transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1D1D1B]/80 via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#1D1D1B] lg:via-transparent lg:to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
