import { Globe, MessageCircle, PhoneCall, MapPin } from "lucide-react";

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
    <section id="arquitectura" className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 text-center md:flex-row md:items-end md:text-left">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#D5007F]">
              Despliegue Omnicanal
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#1D1D1B] sm:text-4xl">
              Donde la ciudadanía ya consulta al INE
            </h2>
          </div>
          <p className="mx-auto max-w-md text-sm text-[#6E7175] md:mx-0">
            Un mismo motor normativo conectado a canales digitales y presenciales
            en 8 semanas.
          </p>
        </div>

        <div className="mt-8 grid items-stretch gap-6 lg:grid-cols-12">
          {/* Left: Photo + KPIs */}
          <div className="flex flex-col overflow-hidden rounded-3xl border border-[#E5E7EB] bg-[#1D1D1B] text-white shadow-lg lg:col-span-5">
            <div className="relative flex-1 min-h-[220px] w-full overflow-hidden">
              <img
                src="/images/tinta-indeleble.jpg"
                alt="Participación ciudadana en jornada electoral en México"
                className="h-full w-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1D1D1B] via-transparent to-transparent" />
            </div>
            <div className="grid grid-cols-3 divide-x divide-[#2E2E2B] py-5 text-center">
              <div>
                <p className="font-display text-2xl font-extrabold text-[#FF6EC4]">
                  24/7
                </p>
                <p className="mt-0.5 text-xs text-[#B2B2B2]">Disponibilidad</p>
              </div>
              <div>
                <p className="font-display text-2xl font-extrabold text-[#FF6EC4]">
                  &lt; 2s
                </p>
                <p className="mt-0.5 text-xs text-[#B2B2B2]">Respuesta</p>
              </div>
              <div>
                <p className="font-display text-2xl font-extrabold text-[#FF6EC4]">
                  100%
                </p>
                <p className="mt-0.5 text-xs text-[#B2B2B2]">Trazabilidad</p>
              </div>
            </div>
          </div>

          {/* Right: Channels + Roadmap */}
          <div className="flex flex-col justify-between gap-5 lg:col-span-7">
            <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4">
              {CHANNELS.map((ch) => {
                const Icon = ch.icon;
                return (
                  <div
                    key={ch.name}
                    className="rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] p-4 text-center transition-all hover:border-[#F5C2E0] hover:bg-[#FDF2F8]"
                  >
                    <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#D5007F] shadow-2xs">
                      <Icon className="h-5 w-5" />
                    </div>
                    <p className="mt-3 text-xs font-bold text-[#1D1D1B]">
                      {ch.name}
                    </p>
                    <p className="mt-0.5 text-[11px] font-medium text-[#6E7175]">
                      {ch.tag}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="rounded-3xl border border-[#E5E7EB] bg-[#F6F7F9] p-6">
              <div className="mb-4 flex items-center justify-between">
                <p className="text-xs font-bold uppercase tracking-wider text-[#6E7175]">
                  Hoja de Ruta de Implementación
                </p>
                <span className="rounded-full bg-[#D5007F] px-3 py-0.5 text-[11px] font-bold text-white">
                  8 Semanas
                </span>
              </div>
              <div className="grid gap-3.5 sm:grid-cols-3">
                {ROADMAP.map((step) => (
                  <div
                    key={step.phase}
                    className="rounded-2xl border border-[#E5E7EB] bg-white p-4 shadow-2xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-base font-extrabold text-[#D5007F]">
                        {step.phase}
                      </span>
                      <span className="text-[11px] font-semibold text-[#6E7175]">
                        {step.timing}
                      </span>
                    </div>
                    <h3 className="mt-2.5 text-sm font-bold text-[#1D1D1B]">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#6E7175]">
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
