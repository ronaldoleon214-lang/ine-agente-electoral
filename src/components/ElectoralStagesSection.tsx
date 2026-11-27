import { useState } from "react";
import { Calendar, CheckCircle2, ArrowRight } from "lucide-react";
import { ELECTORAL_STAGES } from "../data/electoralKnowledge";

export function ElectoralStagesSection() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const current = ELECTORAL_STAGES[selectedIndex];

  return (
    <section id="etapas" className="bg-white py-8 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F5C2E0] bg-[#FDF2F8] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#A80064]">
            <Calendar className="h-3.5 w-3.5 text-[#D5007F]" />
            Cobertura del Ciclo Electoral (LGIPE)
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#1D1D1B] sm:text-4xl">
            Un agente que evoluciona con cada etapa del Proceso Electoral
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#3D3E40]">
            Las preguntas de la ciudadanía cambian según el calendario
            electoral. El conocimiento del agente se actualiza por fase para
            dar respuestas oportunas desde la preparación hasta la calificación.
          </p>
        </div>

        {/* Stage selector tabs */}
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {ELECTORAL_STAGES.map((stage, idx) => {
            const active = idx === selectedIndex;
            return (
              <button
                key={stage.number}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className={`group rounded-xl border p-5 text-left transition-all ${
                  active
                    ? "border-[#D5007F] bg-[#D5007F] text-white shadow-md shadow-[#D5007F]/20"
                    : "border-[#E5E7EB] bg-[#F9FAFB] text-[#1D1D1B] hover:border-[#F5C2E0] hover:bg-[#FDF2F8]"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`font-display text-xs font-bold tracking-widest ${
                      active ? "text-white/90" : "text-[#D5007F]"
                    }`}
                  >
                    ETAPA {stage.number}
                  </span>
                  <ArrowRight
                    className={`h-4 w-4 transition-transform ${
                      active
                        ? "translate-x-0.5 text-white"
                        : "text-[#B2B2B2] group-hover:translate-x-0.5 group-hover:text-[#D5007F]"
                    }`}
                  />
                </div>
                <h3 className="mt-2 font-display text-lg font-bold leading-snug">
                  {stage.title}
                </h3>
                <p
                  className={`mt-1 text-xs ${
                    active ? "text-white/85" : "text-[#6E7175]"
                  }`}
                >
                  {stage.period}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active stage detail panel with editorial photo */}
        <div className="mt-6 overflow-hidden rounded-2xl border border-[#F5C2E0] bg-gradient-to-br from-[#FDF2F8] via-white to-[#F6F7F9]">
          <div className="grid lg:grid-cols-12">
            <div className="p-6 sm:p-8 lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-md border border-[#F5C2E0] bg-white px-3 py-1 text-xs font-bold text-[#D5007F] shadow-2xs">
                <span>Etapa {current.number}</span>
                <span className="text-[#B2B2B2]">•</span>
                <span className="font-medium text-[#3D3E40]">
                  {current.period}
                </span>
              </div>
              <h3 className="mt-4 font-display text-2xl font-bold text-[#1D1D1B] sm:text-3xl">
                {current.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[#3D3E40]">
                {current.summary}
              </p>

              <ul className="mt-5 space-y-2.5">
                {current.agentCapabilities.map((cap) => (
                  <li key={cap} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D5007F]" />
                    <span className="text-sm leading-relaxed text-[#1D1D1B]">
                      {cap}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2">
                {current.keyTopics.map((topic) => (
                  <span
                    key={topic}
                    className="rounded-full border border-[#F5C2E0] bg-white px-3 py-1 text-xs font-semibold text-[#A80064]"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative min-h-[260px] bg-[#1D1D1B] lg:col-span-5">
              <img
                src="/images/jornada-electoral.jpg"
                alt="Casilla electoral y urna de votación transparente"
                className="h-full w-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1D1D1B]/80 via-transparent to-transparent" />
              <div className="absolute right-4 bottom-4 left-4 rounded-xl border border-white/15 bg-[#1D1D1B]/85 p-3.5 text-white backdrop-blur-sm">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#FF6EC4]">
                  Certeza y Transparencia
                </p>
                <p className="mt-0.5 text-xs text-[#E5E7EB]">
                  Acompañamiento ciudadano alineado a la Ley General de
                  Instituciones y Procedimientos Electorales.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
