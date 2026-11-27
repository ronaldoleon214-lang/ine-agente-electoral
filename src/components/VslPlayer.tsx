import { useState, useEffect } from "react";
import {
  Play,
  Pause,
  RotateCcw,
  ChevronRight,
  Volume2,
  Maximize2
} from "lucide-react";

interface VslChapter {
  id: string;
  num: string;
  title: string;
  image: string;
  headline: string;
  caption: string;
  stat: string;
}

const VSL_CHAPTERS: VslChapter[] = [
  {
    id: "reto",
    num: "01",
    title: "El Reto",
    image: "/images/hero-ciudadania.jpg",
    headline: "Millones de dudas en picos de Jornada Electoral",
    caption:
      "Cada proceso electoral satura líneas telefónicas y módulos con preguntas sobre credenciales, casillas y horarios.",
    stat: "Atención simultánea 24/7"
  },
  {
    id: "solucion",
    num: "02",
    title: "Asistente IA",
    image: "/images/votacion-ciudadana.jpg",
    headline: "Respuestas verificadas en menos de 2 segundos",
    caption:
      "El agente orienta en Portal ine.mx, WhatsApp e INETEL con citas directas a la LGIPE y sin sesgo partidista.",
    stat: "< 2s tiempo de respuesta"
  },
  {
    id: "inclusion",
    num: "03",
    title: "Inclusión",
    image: "/images/casilla-accesible.jpg",
    headline: "Lenguaje ciudadano y accesibilidad universal",
    caption:
      "Guía paso a paso para ciudadanía, funcionariado de casilla, observación electoral y voto accesible.",
    stat: "3 perfiles especializados"
  },
  {
    id: "certeza",
    num: "04",
    title: "Certeza",
    image: "/images/urnas-mexico.jpg",
    headline: "Cero alucinaciones: corpus oficial del INE",
    caption:
      "Combate la desinformación sobre Conteo Rápido, PREP y Cómputos Distritales en todo el país.",
    stat: "100% trazabilidad normativa"
  }
];

export function VslPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [chapterIndex, setChapterIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  const safeIndex = Math.min(
    Math.max(chapterIndex, 0),
    VSL_CHAPTERS.length - 1
  );
  const current = VSL_CHAPTERS[safeIndex];

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 100 : prev + 2));
    }, 100);
    return () => clearInterval(interval);
  }, [isPlaying]);

  useEffect(() => {
    if (!isPlaying || progress < 100) return;
    if (safeIndex < VSL_CHAPTERS.length - 1) {
      setChapterIndex(safeIndex + 1);
      setProgress(0);
    } else {
      setIsPlaying(false);
    }
  }, [progress, isPlaying, safeIndex]);

  const handleStart = () => {
    setHasStarted(true);
    setIsPlaying(true);
  };

  const handleSelectChapter = (idx: number) => {
    setHasStarted(true);
    setChapterIndex(idx);
    setProgress(0);
    setIsPlaying(true);
  };

  const handleRestart = () => {
    setHasStarted(true);
    setChapterIndex(0);
    setProgress(0);
    setIsPlaying(true);
  };

  return (
    <div id="vsl" className="relative mx-auto w-full max-w-2xl lg:max-w-none">
      {/* Ambient Rosa INE spotlight */}
      <div className="pointer-events-none absolute -inset-4 rounded-3xl bg-[#D5007F]/25 blur-2xl" />

      <div className="relative overflow-hidden rounded-3xl border border-white/20 bg-[#141413] shadow-2xl shadow-black/70">
        {/* Video Viewport */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
          <img
            src={current.image}
            alt={current.headline}
            className={`h-full w-full object-cover object-center transition-all duration-700 ${
              isPlaying ? "scale-105 opacity-75" : "scale-100 opacity-80"
            }`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#141413] via-[#141413]/35 to-[#141413]/40" />

          {/* Top video bar */}
          <div className="absolute top-4 right-4 left-4 flex items-center justify-between">
            <div className="flex items-center gap-2 rounded-full border border-white/15 bg-black/60 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#D5007F]" />
              <span>Video Propuesta · INE</span>
            </div>
            <span className="rounded-full bg-black/60 px-3 py-1 font-mono text-[11px] font-semibold text-[#E5E7EB] backdrop-blur-md">
              {current.num} / 04 · 01:30
            </span>
          </div>

          {/* Center Play Overlay (clean, unobstructed) */}
          {!isPlaying && (
            <button
              type="button"
              onClick={handleStart}
              aria-label="Reproducir presentación ejecutiva"
              className="group absolute inset-0 flex flex-col items-center justify-center gap-2.5 focus:outline-none"
            >
              <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-[#D5007F] text-white shadow-2xl shadow-[#D5007F]/50 transition-transform duration-300 group-hover:scale-110">
                <span className="absolute inset-0 animate-ping rounded-full bg-[#D5007F]/40" />
                <Play className="relative ml-1 h-7 w-7 fill-current" />
              </div>
              <span className="rounded-full bg-black/75 px-4 py-1 text-xs font-bold tracking-wide text-white backdrop-blur-md">
                {hasStarted
                  ? "Reanudar presentación"
                  : "Ver Video de la Propuesta (01:30)"}
              </span>
            </button>
          )}
        </div>

        {/* Clean Narrative Caption Strip (compact, single-line summary so whole player fits above the fold) */}
        <div className="flex items-center justify-between gap-4 border-b border-[#2E2E2B] bg-[#181817] px-5 py-3 text-white">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#FF6EC4]">
                {current.num} · {current.title}
              </span>
              <span className="text-[#4B5563]">•</span>
              <span className="truncate text-xs text-[#D1D5DB]">
                {current.headline}
              </span>
            </div>
          </div>
          <span className="hidden shrink-0 rounded bg-[#D5007F]/20 px-2.5 py-0.5 text-[10px] font-bold text-[#FF6EC4] sm:inline-block">
            {current.stat}
          </span>
        </div>

        {/* Video Progress & Controls Bar */}
        <div className="bg-[#1D1D1B] px-4 py-3 text-white">
          {/* Progress track */}
          <div className="mb-3 h-1 w-full overflow-hidden rounded-full bg-[#2E2E2B]">
            <div
              className="h-full bg-[#D5007F] transition-all duration-100"
              style={{
                width: `${
                  ((chapterIndex + progress / 100) / VSL_CHAPTERS.length) * 100
                }%`
              }}
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            {/* Play / Pause / Restart */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setHasStarted(true);
                  setIsPlaying((p) => !p);
                }}
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#D5007F] text-white transition-colors hover:bg-[#A80064]"
                aria-label={isPlaying ? "Pausar" : "Reproducir"}
              >
                {isPlaying ? (
                  <Pause className="h-4 w-4" />
                ) : (
                  <Play className="ml-0.5 h-4 w-4 fill-current" />
                )}
              </button>
              <button
                type="button"
                onClick={handleRestart}
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#2B2B28] text-[#D1D5DB] transition-colors hover:text-white"
                aria-label="Reiniciar video"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
              <Volume2 className="ml-1 hidden h-4 w-4 text-[#9CA3AF] sm:block" />
            </div>

            {/* Chapter pills */}
            <div className="flex flex-wrap items-center gap-1.5">
              {VSL_CHAPTERS.map((ch, idx) => (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => handleSelectChapter(idx)}
                  className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                    idx === chapterIndex
                      ? "bg-[#D5007F] text-white"
                      : "bg-[#2B2B28] text-[#B2B2B2] hover:text-white"
                  }`}
                >
                  {ch.num} {ch.title}
                </button>
              ))}
            </div>

            <a
              href="#etapas"
              className="hidden items-center gap-1 text-[11px] font-semibold text-[#FF6EC4] hover:underline sm:inline-flex"
            >
              <span>Ver etapas</span>
              <ChevronRight className="h-3.5 w-3.5" />
              <Maximize2 className="sr-only" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
