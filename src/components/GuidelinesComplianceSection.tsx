import { Scale, Palette, Lock, Accessibility, ArrowRight } from "lucide-react";

const COMPLIANCE_PILLARS = [
  {
    icon: Scale,
    title: "Imparcialidad y Certeza",
    description:
      "RAG cerrado exclusivamente a LGIPE, Reglamento de Elecciones y portales oficiales de ine.mx."
  },
  {
    icon: Palette,
    title: "Identidad Gráfica INE",
    description:
      "Uso armónico de Rosa INE (Pantone 233 C), Negro Institucional, Gris y Blanco."
  },
  {
    icon: Accessibility,
    title: "Lenguaje Ciudadano",
    description:
      "Respuestas claras, con perspectiva de género, lectura fácil y accesibilidad."
  },
  {
    icon: Lock,
    title: "Privacidad LGPDPPSO",
    description:
      "Sin almacenamiento de datos personales sensibles ni perfilamiento político."
  }
];

export function GuidelinesComplianceSection() {
  return (
    <section
      id="lineamientos"
      className="border-t border-[#E5E7EB] bg-[#F6F7F9] py-10 sm:py-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-7 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F5C2E0] bg-[#FDF2F8] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#A80064]">
              <Scale className="h-3.5 w-3.5 text-[#D5007F]" />
              Lineamientos e Identidad
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#1D1D1B] sm:text-4xl">
              Construido bajo los estándares del INE
            </h2>
          </div>

          {/* 3-step verification flow pill */}
          <div className="inline-flex flex-wrap items-center gap-2 self-start rounded-xl bg-[#1D1D1B] px-3.5 py-2.5 text-[11px] font-semibold text-white md:self-auto">
            <span className="text-[#E5E7EB]">1. Pregunta</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#D5007F]" />
            <span className="text-[#FF6EC4]">2. Filtro RAG</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#D5007F]" />
            <span className="rounded bg-[#D5007F] px-2 py-0.5 text-white">
              3. Cita LGIPE
            </span>
          </div>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="grid gap-5 lg:grid-cols-12">
          {/* Featured Photo Card */}
          <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-sm lg:col-span-5">
            <div className="relative h-full min-h-[260px] w-full bg-[#1D1D1B]">
              <img
                src="/images/urnas-mexico.jpg"
                alt="Mamparas oficiales del INE: El voto es libre y secreto"
                className="h-full w-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1D1D1B]/90 via-[#1D1D1B]/20 to-transparent" />
              <div className="absolute right-5 bottom-5 left-5 text-white">
                <span className="inline-block rounded bg-[#D5007F] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                  Neutralidad Garantizada
                </span>
                <p className="mt-2 font-display text-lg font-bold leading-snug">
                  Información verificada sin sesgo ni proselitismo
                </p>
              </div>
            </div>
          </div>

          {/* 2x2 Bento Pillars */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {COMPLIANCE_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="flex flex-col justify-between rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-2xs transition-all hover:border-[#F5C2E0] hover:shadow-sm"
                >
                  <div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FDF2F8] text-[#D5007F]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-display text-base font-bold text-[#1D1D1B]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#3D3E40]">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
