import { useState, useRef, useEffect } from "react";
import {
  Send,
  ShieldCheck,
  BookOpen,
  RotateCcw,
  CheckCircle2,
  MessageSquareText,
  CreditCard,
  Calendar,
  MapPin,
  BarChart3,
  Users,
  FileSearch,
  User,
  ClipboardCheck,
  Eye
} from "lucide-react";
import {
  QUICK_QUESTIONS,
  FUNCIONARIADO_QUESTIONS,
  OBSERVACION_QUESTIONS,
  FOLLOWUP_ANSWERS,
  EXTRA_ELECTORAL_QA,
  type AgentQA
} from "../data/electoralKnowledge";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string[];
  source?: string;
  actionLabel?: string;
}

type ProfileKey = "Ciudadanía" | "Funcionariado de Casilla" | "Observación";

const PROFILE_DATA: Record<
  ProfileKey,
  { questions: AgentQA[]; defaultIndex: number }
> = {
  Ciudadanía: { questions: QUICK_QUESTIONS, defaultIndex: 2 },
  "Funcionariado de Casilla": {
    questions: FUNCIONARIADO_QUESTIONS,
    defaultIndex: 0
  },
  Observación: { questions: OBSERVACION_QUESTIONS, defaultIndex: 0 }
};

const QUESTION_ICONS: Record<string, typeof CreditCard> = {
  credencial: CreditCard,
  etapas: Calendar,
  casilla: MapPin,
  "prep-computos": BarChart3,
  observacion: Users,
  conoceles: FileSearch,
  instalacion: ClipboardCheck,
  "voto-valido": CheckCircle2,
  "actas-paquete": BookOpen,
  sustitucion: Users,
  acreditacion: Eye,
  "derechos-limites": ShieldCheck,
  "computos-obs": BarChart3
};

function buildSeedMessages(profile: ProfileKey): ChatMessage[] {
  const { questions, defaultIndex } = PROFILE_DATA[profile];
  const qa = questions[defaultIndex];
  return [
    {
      id: `seed-u-${profile}`,
      role: "user",
      content: [qa.question]
    },
    {
      id: `seed-a-${profile}`,
      role: "assistant",
      content: qa.answer,
      source: qa.source,
      actionLabel: qa.actionLabel
    }
  ];
}

function findBestMatch(query: string, pool: AgentQA[]): AgentQA | null {
  const q = query.toLowerCase();
  const all = [
    ...pool,
    ...QUICK_QUESTIONS,
    ...FUNCIONARIADO_QUESTIONS,
    ...OBSERVACION_QUESTIONS
  ];
  for (const extra of EXTRA_ELECTORAL_QA) {
    if (extra.keywords.some((kw) => q.includes(kw))) {
      return extra.qa;
    }
  }
  if (
    q.includes("credencial") ||
    q.includes("cita") ||
    q.includes("renovar") ||
    q.includes("domicilio")
  ) {
    return QUICK_QUESTIONS[0];
  }
  if (q.includes("etapa") || q.includes("calendario") || q.includes("veda")) {
    return QUICK_QUESTIONS[1];
  }
  if (
    q.includes("casilla") ||
    q.includes("ubico") ||
    q.includes("votar") ||
    q.includes("especial")
  ) {
    return QUICK_QUESTIONS[2];
  }
  if (
    q.includes("prep") ||
    q.includes("conteo") ||
    q.includes("computo") ||
    q.includes("cómputo")
  ) {
    return QUICK_QUESTIONS[3];
  }
  if (q.includes("instal") || q.includes("07:30") || q.includes("apertura")) {
    return FUNCIONARIADO_QUESTIONS[0];
  }
  if (q.includes("nulo") || q.includes("válido") || q.includes("valido")) {
    return FUNCIONARIADO_QUESTIONS[1];
  }
  if (q.includes("acta") || q.includes("paquete")) {
    return FUNCIONARIADO_QUESTIONS[2];
  }
  if (q.includes("observador") || q.includes("acredit")) {
    return OBSERVACION_QUESTIONS[0];
  }
  if (q.includes("conoceles") || q.includes("candidat")) {
    return QUICK_QUESTIONS[5];
  }
  return all.find((item) => item.question.toLowerCase().includes(q)) ?? null;
}

interface AgentSimulatorProps {
  externalQuery?: { text: string; id: number } | null;
}

export function AgentSimulator({ externalQuery }: AgentSimulatorProps) {
  const [activeProfile, setActiveProfile] = useState<ProfileKey>("Ciudadanía");
  const [messages, setMessages] = useState<ChatMessage[]>(() =>
    buildSeedMessages("Ciudadanía")
  );
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [activeTopicId, setActiveTopicId] = useState<string | null>(
    PROFILE_DATA["Ciudadanía"].questions[
      PROFILE_DATA["Ciudadanía"].defaultIndex
    ].id
  );
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const currentQuestions = PROFILE_DATA[activeProfile].questions;

  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop =
        scrollContainerRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  useEffect(() => {
    if (externalQuery?.text) {
      setActiveProfile("Ciudadanía");
      handleAsk(externalQuery.text);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [externalQuery]);

  const handleProfileChange = (profile: ProfileKey) => {
    setActiveProfile(profile);
    const { questions, defaultIndex } = PROFILE_DATA[profile];
    setActiveTopicId(questions[defaultIndex].id);
    setMessages(buildSeedMessages(profile));
    setInputValue("");
    setIsTyping(false);
  };

  const handleAsk = (questionText: string, preset?: AgentQA) => {
    const trimmed = questionText.trim();
    if (!trimmed || isTyping) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: [trimmed]
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");
    setIsTyping(true);
    if (preset) setActiveTopicId(preset.id);

    setTimeout(() => {
      const matched = preset ?? findBestMatch(trimmed, currentQuestions);
      const assistantMsg: ChatMessage = matched
        ? {
            id: `a-${Date.now()}`,
            role: "assistant",
            content: matched.answer,
            source: matched.source,
            actionLabel: matched.actionLabel
          }
        : {
            id: `a-${Date.now()}`,
            role: "assistant",
            content: [
              "Gracias por tu consulta. En esta demostración interactiva el agente responde con base en el corpus electoral oficial.",
              "Para orientación específica sobre tu situación particular o seguimiento de folio, puedes comunicarte a INETEL (800 433 2000) o seleccionar alguno de los temas frecuentes del panel izquierdo."
            ],
            source: "Protocolo de Escalamiento Seguro · INETEL / Portal INE"
          };

      setMessages((prev) => [...prev, assistantMsg]);
      setIsTyping(false);
    }, 450);
  };

  const handleFollowup = (actionLabel: string) => {
    if (isTyping) return;
    const followup = FOLLOWUP_ANSWERS[actionLabel];
    if (!followup) {
      handleAsk(`Dame más detalle sobre: ${actionLabel}`);
      return;
    }
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: [actionLabel]
    };
    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);
    setTimeout(() => {
      const assistantMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        role: "assistant",
        content: followup.content,
        source: followup.source
      };
      setMessages((prev) => [...prev, assistantMsg]);
      setIsTyping(false);
    }, 380);
  };

  const handleReset = () => {
    handleProfileChange(activeProfile);
  };

  return (
    <section
      id="simulador"
      className="border-y border-[#E5E7EB] bg-[#F6F7F9] py-8 sm:py-10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center rounded-full border border-[#F5C2E0] bg-[#FDF2F8] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#A80064]">
              Demostración Interactiva
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#1D1D1B] sm:text-4xl">
              Prueba cómo responde el Agente Electoral
            </h2>
            <p className="mt-2 max-w-2xl text-base text-[#3D3E40]">
              Cambia de perfil (Ciudadanía, Funcionariado u Observación) o
              selecciona una consulta para probar el agente.
            </p>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 self-start rounded-lg border border-[#D1D5DB] bg-white px-3.5 py-2 text-xs font-semibold text-[#3D3E40] transition-colors hover:border-[#D5007F] hover:text-[#D5007F] md:self-auto"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reiniciar conversación
          </button>
        </div>

        <div className="grid items-stretch gap-6 lg:grid-cols-12">
          {/* Left panel: Frequent Questions filtered by activeProfile */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-4">
            <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-xs">
              <div className="mb-3.5 flex items-center justify-between gap-2 text-xs font-bold uppercase tracking-wider text-[#6E7175]">
                <span className="flex items-center gap-2">
                  <MessageSquareText className="h-4 w-4 text-[#D5007F]" />
                  Consultas · {activeProfile}
                </span>
              </div>
              <div className="space-y-2">
                {currentQuestions.map((item) => {
                  const isActive = activeTopicId === item.id;
                  const Icon = QUESTION_ICONS[item.id] ?? MessageSquareText;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleAsk(item.question, item)}
                      className={`flex w-full items-start gap-3 rounded-xl border p-3 text-left transition-all ${
                        isActive
                          ? "border-[#D5007F] bg-[#D5007F] text-white shadow-md shadow-[#D5007F]/15"
                          : "border-[#E5E7EB] bg-[#F9FAFB] text-[#1D1D1B] hover:border-[#F5C2E0] hover:bg-[#FDF2F8]"
                      }`}
                    >
                      <div
                        className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                          isActive
                            ? "bg-white/20 text-white"
                            : "bg-white text-[#D5007F] shadow-2xs"
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <span
                          className={`block text-[10px] font-bold uppercase tracking-wider ${
                            isActive ? "text-white/90" : "text-[#D5007F]"
                          }`}
                        >
                          {item.category}
                        </span>
                        <span className="mt-0.5 block text-xs font-semibold leading-snug sm:text-sm">
                          {item.shortLabel}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="rounded-2xl border border-[#2E2E2B] border-l-4 border-l-[#D5007F] bg-[#1D1D1B] p-4 text-white">
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#FF6EC4]" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#FF6EC4]">
                    Garantía de Neutralidad
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#D1D5DB]">
                    Operación con recuperación cerrada (RAG) sobre documentos
                    oficiales del INE. Bloquea opiniones políticas o
                    recomendación del voto.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right panel: Interactive Chat Interface with fixed height and internal scroll */}
          <div className="flex h-[560px] flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-md lg:col-span-8 lg:h-[640px]">
            {/* Chat header with functional profile switcher */}
            <div className="border-b border-[#2E2E2B] border-t-4 border-t-[#D5007F] bg-[#1D1D1B] px-5 py-3.5 text-white">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#D5007F] font-display text-xs font-extrabold tracking-tight text-white">
                    INE
                  </div>
                  <div>
                    <p className="text-sm font-bold leading-tight">
                      Orientador Electoral Digital
                    </p>
                    <div className="flex items-center gap-1.5 text-[11px] text-[#D1D5DB]">
                      <span className="h-2 w-2 rounded-full bg-emerald-400" />
                      <span>Activo · Perfil: {activeProfile}</span>
                    </div>
                  </div>
                </div>

                {/* Audience profile pills */}
                <div className="flex items-center gap-1 rounded-lg bg-[#2B2B28] p-1">
                  {(Object.keys(PROFILE_DATA) as ProfileKey[]).map((prof) => (
                    <button
                      key={prof}
                      type="button"
                      onClick={() => handleProfileChange(prof)}
                      className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                        activeProfile === prof
                          ? "bg-[#D5007F] text-white"
                          : "text-[#B2B2B2] hover:text-white"
                      }`}
                    >
                      {prof}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Messages area */}
            <div
              ref={scrollContainerRef}
              className="ine-scroll flex-1 space-y-4 overflow-y-auto bg-[#F9FAFB] p-5"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex items-start gap-2.5 ${
                    msg.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  {msg.role === "assistant" && (
                    <div className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#1D1D1B] font-display text-[9px] font-extrabold text-white">
                      INE
                    </div>
                  )}

                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3.5 sm:max-w-[78%] ${
                      msg.role === "user"
                        ? "rounded-tr-sm bg-[#D5007F] text-white shadow-xs"
                        : "rounded-tl-sm border border-[#E5E7EB] border-l-4 border-l-[#D5007F] bg-white text-[#1D1D1B] shadow-2xs"
                    }`}
                  >
                    <div className="space-y-2 text-sm leading-relaxed">
                      {msg.content.map((paragraph, idx) => (
                        <p key={idx}>{paragraph}</p>
                      ))}
                    </div>

                    {msg.actionLabel && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            if (
                              msg.actionLabel
                                ?.toLowerCase()
                                .includes("línea de tiempo")
                            ) {
                              document
                                .getElementById("etapas")
                                ?.scrollIntoView({ behavior: "smooth" });
                            } else if (msg.actionLabel) {
                              handleFollowup(msg.actionLabel);
                            }
                          }}
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#F5C2E0] bg-[#FDF2F8] px-3 py-1.5 text-xs font-semibold text-[#A80064] transition-colors hover:bg-[#D5007F] hover:text-white"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          {msg.actionLabel}
                        </button>
                      </div>
                    )}

                    {msg.source && (
                      <div className="mt-3 flex items-center gap-1.5 border-t border-[#F2F3F4] pt-2.5 text-[11px] font-medium text-[#6E7175]">
                        <BookOpen className="h-3.5 w-3.5 shrink-0 text-[#D5007F]" />
                        <span>Fuente: {msg.source}</span>
                      </div>
                    )}
                  </div>

                  {msg.role === "user" && (
                    <div className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#FDF2F8] text-[#D5007F]">
                      <User className="h-3.5 w-3.5" />
                    </div>
                  )}
                </div>
              ))}

              {isTyping && (
                <div className="flex items-center gap-2.5">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#1D1D1B] font-display text-[9px] font-extrabold text-white">
                    INE
                  </div>
                  <div className="flex items-center gap-2 rounded-2xl border border-[#E5E7EB] bg-white px-4 py-3 text-xs font-medium text-[#6E7175]">
                    <span className="flex gap-1">
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#D5007F]" />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#D5007F] [animation-delay:0.15s]" />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#D5007F] [animation-delay:0.3s]" />
                    </span>
                    <span>Consultando normatividad electoral...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Input bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleAsk(inputValue);
              }}
              className="border-t border-[#E5E7EB] bg-white p-3.5"
            >
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Escribe una duda sobre credencial, casillas, PREP, actas, observación..."
                  className="flex-1 rounded-xl border border-[#D1D5DB] bg-[#F9FAFB] px-4 py-2.5 text-sm text-[#1D1D1B] placeholder:text-[#6E7175] focus:border-[#D5007F] focus:bg-white focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={!inputValue.trim() || isTyping}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#D5007F] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#A80064] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <span className="hidden sm:inline">Consultar</span>
                  <Send className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-2 flex items-center justify-between text-[11px] text-[#6E7175]">
                <span className="flex items-center gap-1">
                  <CheckCircle2 className="h-3 w-3 text-[#D5007F]" />
                  No almacena datos personales ni orientación política
                </span>
                <span>Modo activo: {activeProfile}</span>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
