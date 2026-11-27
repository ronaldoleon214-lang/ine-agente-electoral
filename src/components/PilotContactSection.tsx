import { useState } from "react";
import { Send, CheckCircle2, Building2 } from "lucide-react";

export function PilotContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [area, setArea] = useState("Comunicación Social");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <section
      id="contacto"
      className="border-t border-[#D5007F] bg-[#1D1D1B] py-8 text-white sm:py-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="text-center lg:col-span-6 lg:text-left">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D5007F]/50 bg-[#D5007F]/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#FF6EC4]">
              <Building2 className="h-3.5 w-3.5" />
              Propuesta Técnica y Piloto Institucional
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Llevemos la orientación electoral inteligente a toda la ciudadanía
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#D1D5DB] lg:mx-0">
              Solicita una demostración técnica personalizada con el corpus
              normativo real del INE, pruebas de neutralidad editorial y
              dimensionamiento para la próxima Jornada Electoral.
            </p>

            <div className="mt-8 grid gap-4 border-t border-[#3D3E40] pt-6 sm:grid-cols-2">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#FF6EC4]">
                  Áreas de aplicación
                </p>
                <p className="mt-1 text-sm text-[#D1D5DB]">
                  DECEYEC, Registro Federal de Electores, Comunicación Social y
                  UNICOM.
                </p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#FF6EC4]">
                  Entregable del Piloto
                </p>
                <p className="mt-1 text-sm text-[#D1D5DB]">
                  Sandbox privado con 100% de trazabilidad documental en 3
                  semanas.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-[#3D3E40] border-t-4 border-t-[#D5007F] bg-white p-6 text-[#1D1D1B] shadow-xl sm:p-8">
              {submitted ? (
                <div className="py-8 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#FDF2F8] text-[#D5007F]">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-[#1D1D1B]">
                    Solicitud de piloto registrada
                  </h3>
                  <p className="mt-2 text-sm text-[#3D3E40]">
                    Gracias, <span className="font-semibold">{name}</span>.
                    Hemos preparado el dossier técnico para el área de{" "}
                    <span className="font-semibold">{area}</span> y nos
                    pondremos en contacto a{" "}
                    <span className="font-semibold">{email}</span>.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName("");
                      setEmail("");
                    }}
                    className="mt-6 rounded-lg border border-[#D1D5DB] px-4 py-2 text-xs font-semibold text-[#3D3E40] hover:border-[#D5007F] hover:text-[#D5007F]"
                  >
                    Enviar otra solicitud
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h3 className="font-display text-xl font-bold text-[#1D1D1B]">
                    Agendar presentación ejecutiva
                  </h3>
                  <p className="text-xs text-[#6E7175]">
                    Completa los datos para recibir la ficha técnica y acceso al
                    ambiente de pruebas.
                  </p>

                  <div>
                    <label className="block text-xs font-semibold text-[#3D3E40]">
                      Nombre y cargo
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ej. Dirección de Atención Ciudadana"
                      className="mt-1.5 w-full rounded-xl border border-[#D1D5DB] bg-[#F9FAFB] px-3.5 py-2.5 text-sm text-[#1D1D1B] focus:border-[#D5007F] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#3D3E40]">
                      Correo institucional o de contacto
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nombre@ine.mx"
                      className="mt-1.5 w-full rounded-xl border border-[#D1D5DB] bg-[#F9FAFB] px-3.5 py-2.5 text-sm text-[#1D1D1B] focus:border-[#D5007F] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#3D3E40]">
                      Área o Junta de interés
                    </label>
                    <select
                      value={area}
                      onChange={(e) => setArea(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#D1D5DB] bg-[#F9FAFB] px-3.5 py-2.5 text-sm text-[#1D1D1B] focus:border-[#D5007F] focus:bg-white focus:outline-none"
                    >
                      <option>Comunicación Social</option>
                      <option>
                        Dirección Ejecutiva de Capacitación Electoral (DECEYEC)
                      </option>
                      <option>Registro Federal de Electores (RFE)</option>
                      <option>
                        Unidad Técnica de Servicios de Informática (UNICOM)
                      </option>
                      <option>Junta Local / Distrital Ejecutiva</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#D5007F] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#A80064]"
                  >
                    <span>Solicitar Demo y Propuesta Ejecutiva</span>
                    <Send className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
