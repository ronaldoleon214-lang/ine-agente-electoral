import { Globe, MessageCircle, PhoneCall, MapPin, Layers } from "lucide-react";

const CHANNELS = [
  { icon: Globe, name: "Portal ine.mx", tag: "Widget Web" },
  { icon: MessageCircle, name: "WhatsApp Oficial", tag: "Mensajería" },
  { icon: PhoneCall, name: "INETEL", tag: "Asistencia Voz" },
  { icon: MapPin, name: "Módulos MAC", tag: "QR en sitio" }
];

const ROADMAP = [
  {
    phase: "01",
    timing: "Semanas 1–3",
    title: "Corpus Oficial y Guardrails",
    summary: "Indexación de LGIPE, reglamentos y tono ciudadano."
  },
  {
    phase: "02",
    timing: "Semanas 4–6",
    title: "Piloto y Auditoría",
    summary: "Pruebas de estrés con preguntas reales de INETEL."
  },
  {
    phase: "03",
    timing: "Semanas 7–8",
    title: "Despliegue Nacional",
    summary: "Publicación omnicanal para picos de Jornada Electoral."
  }
];

export function ProposalArchitectureSection() {
  return (
    <section id="arquitectura" className="bg-white py-10 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-7 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F5C2E0] bg-[#FDF2F8] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#A80064]">
              <Layers className="h-3.5 w-3.5 text-[#D5007F]" />
              Despliegue Omnicanal
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#1D1D1B] sm:text-4xl">
              Donde la ciudadanía ya consulta al INE
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#6E7175]">
            Un mismo motor normativo conectado a canales digitales y presenciales
            en 8 semanas.
          </p>
        </div>

        {/* Top row: Photo + KPI banner + 4 Channels */}
        <div className="grid gap-5 lg:grid-cols-12">
          <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-[#1D1D1B] text-white shadow-sm lg:col-span-5">
            <div className="relative aspect-[16/9] w-full overflow-hidden">
              <img
                src="/images/tinta-indeleble.jpg"
                alt="Participación ciudadana en jornada electoral en México"
                className="h-full w-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1D1D1B] via-transparent to-transparent" />
            </div>
            <div className="grid grid-cols-3 divide-x divide-[#2E2E2B] py-4 text-center">
              <div>
                <p className="font-display text-xl font-extrabold text-[#FF6EC4]">
                  24/7
                </p>
                <p className="mt-0.5 text-[11px] text-[#D1D5DB]">
                  Disponibilidad
                </p>
              </div>
              <div>
                <p className="font-display text-xl font-extrabold text-[#FF6EC4]">
                  &lt; 2s
                </p>
                <p className="mt-0.5 text-[11px] text-[#D1D5DB]">Respuesta</p>
              </div>
              <div>
                <p className="font-display text-xl font-extrabold text-[#FF6EC4]">
                  100%
                </p>
                <p className="mt-0.5 text-[11px] text-[#D1D5DB]">
                  Trazabilidad
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 lg:col-span-7">
            {/* 4-channel strip */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {CHANNELS.map((ch) => {
                const Icon = ch.icon;
                return (
                  <div
                    key={ch.name}
                    className="rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-4 text-center transition-colors hover:border-[#F5C2E0] hover:bg-[#FDF2F8]"
                  >
                    <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#D5007F] shadow-2xs">
                      <Icon className="h-5 w-5" />
                    </div>
                    <p className="mt-2.5 text-xs font-bold text-[#1D1D1B]">
                      {ch.name}
                    </p>
                    <p className="text-[10px] font-medium text-[#6E7175]">
                      {ch.tag}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Connected 3-phase horizontal timeline */}
            <div className="relative rounded-2xl border border-[#E5E7EB] bg-[#F6F7F9] p-5">
              <div className="mb-3 flex items-center justify-between">
                <p className="text-xs font-bold uppercase tracking-wider text-[#6E7175]">
                  Hoja de Ruta de Implementación
                </p>
                <span className="rounded-md bg-[#FDF2F8] px-2.5 py-0.5 text-[11px] font-bold text-[#A80064]">
                  8 Semanas
                </span>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                {ROADMAP.map((step) => (
                  <div
                    key={step.phase}
                    className="rounded-xl border border-[#E5E7EB] bg-white p-4 shadow-2xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-display text-lg font-extrabold text-[#D5007F]">
                        {step.phase}
                      </span>
                      <span className="rounded bg-[#F6F7F9] px-2 py-0.5 text-[10px] font-semibold text-[#6E7175]">
                        {step.timing}
                      </span>
                    </div>
                    <h3 className="mt-2 text-sm font-bold text-[#1D1D1B]">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-xs leading-snug text-[#6E7175]">
                      {step.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
