import { ArrowRight } from "lucide-react";

const COMPLIANCE_PILLARS = [
  {
    num: "01",
    title: "Imparcialidad y Certeza Normativa",
    description:
      "RAG cerrado exclusivamente a LGIPE, Reglamento de Elecciones y portales oficiales de ine.mx."
  },
  {
    num: "02",
    title: "Identidad Gráfica INE",
    description:
      "Uso armónico de Rosa INE (Pantone 233 C), Negro Institucional, Gris y Blanco."
  },
  {
    num: "03",
    title: "Lenguaje Ciudadano e Incluyente",
    description:
      "Respuestas claras, con perspectiva de género, lectura fácil y accesibilidad."
  },
  {
    num: "04",
    title: "Privacidad y Cero Perfilamiento",
    description:
      "Cumplimiento LGPDPPSO: sin almacenamiento de datos sensibles ni orientación del voto."
  }
];

export function GuidelinesComplianceSection() {
  return (
    <section
      id="lineamientos"
      className="border-t border-[#E5E7EB] bg-[#F6F7F9] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left: Clean Editorial Photo + Verification Pipeline */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-[#E5E7EB] bg-white shadow-lg">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1D1D1B]">
                <img
                  src="/images/urnas-mexico.jpg"
                  alt="Mamparas oficiales del INE: El voto es libre y secreto"
                  className="h-full w-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1D1D1B]/85 via-transparent to-transparent" />
                <div className="absolute right-5 bottom-5 left-5 text-white">
                  <span className="inline-block rounded-md bg-[#D5007F] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider">
                    Neutralidad Garantizada
                  </span>
                  <p className="mt-2 font-display text-lg font-bold leading-snug">
                    Información verificada sin sesgo ni proselitismo
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2 bg-[#1D1D1B] px-4 py-4 text-xs font-semibold text-white sm:justify-between sm:px-5">
                <span className="text-[#D1D5DB]">1. Pregunta</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#D5007F]" />
                <span className="text-[#FF6EC4]">2. Filtro RAG</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#D5007F]" />
                <span className="rounded-md bg-[#D5007F] px-2.5 py-1 text-white">
                  3. Cita LGIPE
                </span>
              </div>
            </div>
          </div>

          {/* Right: Editorial Numbered List (cleaner than 4 generic boxes) */}
          <div className="lg:col-span-7">
            <div className="text-center lg:text-left">
              <p className="text-xs font-bold uppercase tracking-widest text-[#D5007F]">
                Lineamientos e Identidad
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#1D1D1B] sm:text-4xl">
                Construido bajo los estándares del INE
              </h2>
            </div>

            <div className="mt-6 divide-y divide-[#E5E7EB] rounded-2xl border border-[#E5E7EB] bg-white px-6 shadow-2xs">
              {COMPLIANCE_PILLARS.map((pillar) => (
                <div
                  key={pillar.num}
                  className="flex items-start gap-4 py-4.5 sm:items-center"
                >
                  <span className="font-mono text-sm font-extrabold text-[#D5007F]">
                    {pillar.num}
                  </span>
                  <div className="flex-1">
                    <h3 className="font-display text-base font-bold text-[#1D1D1B]">
                      {pillar.title}
                    </h3>
                    <p className="mt-0.5 text-sm leading-relaxed text-[#6E7175]">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
