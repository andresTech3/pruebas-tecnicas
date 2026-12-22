"use client";

import { useEffect, useMemo, useState, useCallback } from "react";
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  Clock,
  Copy,
  Flag,
  Play,
  Printer,
  RotateCcw,
  Share2,
  Sparkles,
  XCircle,
  ArrowRight,
  BookOpen,
} from "lucide-react";
import { ExamQuestion } from "@/lib/types";

type SimulatorMode = "practica" | "examen";
type Phase = "intro" | "active" | "results";

interface ExamSimulatorProps {
  examSlug: string;
  examTitle: string;
  countryName: string;
  passingScorePercent: number;
  questions: ExamQuestion[];
  durationMinutes?: number;
  drillLabel?: string;
}

const OPTION_LETTERS = ["A", "B", "C", "D"] as const;

export function ExamSimulator({
  examSlug,
  examTitle,
  countryName,
  passingScorePercent,
  questions,
  durationMinutes = 10,
  drillLabel,
}: ExamSimulatorProps) {
  const [mode, setMode] = useState<SimulatorMode>("practica");
  const [phase, setPhase] = useState<Phase>("intro");
  const [activeQuestions, setActiveQuestions] = useState<ExamQuestion[]>(questions);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState(durationMinutes * 60);
  const [bestScore, setBestScore] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const storageKey = `apruebaya_best_${examSlug}_${drillLabel || "full"}`;

  const trackEvent = useCallback(
    (type: "view" | "start" | "complete", extra?: { passed?: boolean; score?: number }) => {
      try {
        fetch("/api/analytics", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            type,
            slug: examSlug,
            country: countryName,
            referrer: typeof document !== "undefined" ? document.referrer || "directo" : "directo",
            ...extra,
          }),
        }).catch(() => {});
      } catch {
        // Ignore network errors in offline mode
      }
    },
    [examSlug, countryName]
  );

  useEffect(() => {
    trackEvent("view");
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) setBestScore(Number(saved));
    } catch {
      // Ignore storage restrictions
    }
  }, [storageKey, trackEvent]);

  const finishExam = useCallback(
    (finalAnswers: Record<string, number>, qList: ExamQuestion[]) => {
      const correctCount = qList.reduce(
        (acc, q) => acc + (finalAnswers[q.id] === q.correctIndex ? 1 : 0),
        0
      );
      const pct = Math.round((correctCount / qList.length) * 100);
      const passed = pct >= passingScorePercent;

      setPhase("results");
      trackEvent("complete", { passed, score: pct });

      try {
        const prev = localStorage.getItem(storageKey);
        const prevNum = prev ? Number(prev) : -1;
        if (pct > prevNum) {
          localStorage.setItem(storageKey, String(pct));
          setBestScore(pct);
        }
      } catch {
        // Ignore storage restrictions
      }
    },
    [passingScorePercent, storageKey, trackEvent]
  );

  useEffect(() => {
    if (phase !== "active" || mode !== "examen") return;
    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          finishExam(answers, activeQuestions);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [phase, mode, answers, activeQuestions, finishExam]);

  const currentQuestion = activeQuestions[currentIndex];
  const selectedOption = currentQuestion ? answers[currentQuestion.id] : undefined;
  const isAnswered = selectedOption !== undefined;

  const startSession = (selectedMode: SimulatorMode, customList?: ExamQuestion[]) => {
    const list = customList && customList.length > 0 ? customList : questions;
    setMode(selectedMode);
    setActiveQuestions(list);
    setCurrentIndex(0);
    setAnswers({});
    setFlagged({});
    setSecondsLeft(Math.max(3, Math.ceil(list.length * 1.1)) * 60);
    setPhase("active");
    trackEvent("start");
  };

  const handleSelectOption = useCallback(
    (optionIndex: number) => {
      if (!currentQuestion) return;
      if (mode === "practica" && answers[currentQuestion.id] !== undefined) return;
      setAnswers((prev) => ({ ...prev, [currentQuestion.id]: optionIndex }));
    },
    [currentQuestion, mode, answers]
  );

  const handleNext = useCallback(() => {
    if (currentIndex + 1 < activeQuestions.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      finishExam(answers, activeQuestions);
    }
  }, [currentIndex, activeQuestions, answers, finishExam]);

  useEffect(() => {
    if (phase !== "active") return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key >= "1" && e.key <= "4") {
        handleSelectOption(Number(e.key) - 1);
      } else if (e.key === "Enter" && isAnswered) {
        handleNext();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [phase, isAnswered, handleSelectOption, handleNext]);

  const results = useMemo(() => {
    const correct = activeQuestions.filter((q) => answers[q.id] === q.correctIndex);
    const wrong = activeQuestions.filter((q) => answers[q.id] !== q.correctIndex);
    const pct =
      activeQuestions.length > 0
        ? Math.round((correct.length / activeQuestions.length) * 100)
        : 0;

    const byTopic = new Map<string, { total: number; correct: number }>();
    for (const q of activeQuestions) {
      const entry = byTopic.get(q.topic) || { total: 0, correct: 0 };
      entry.total += 1;
      if (answers[q.id] === q.correctIndex) entry.correct += 1;
      byTopic.set(q.topic, entry);
    }

    return {
      correctCount: correct.length,
      wrongQuestions: wrong,
      pct,
      passed: pct >= passingScorePercent,
      topicBreakdown: Array.from(byTopic.entries()),
    };
  }, [activeQuestions, answers, passingScorePercent]);

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  const handleCopyShare = async () => {
    const text = `Acabo de sacar ${results.pct}% (${results.correctCount}/${activeQuestions.length}) en ${examTitle} en ApruebaYa. ${
      results.passed ? "¡APROBADO!" : "Seguimos practicando."
    }`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback ignored
    }
  };

  if (phase === "intro") {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
              <Sparkles className="h-3.5 w-3.5" />
              {drillLabel ? `Práctica por tema: ${drillLabel}` : "Simulacro interactivo 2026"}
            </span>
            <h2 className="mt-2 text-xl sm:text-2xl font-extrabold text-slate-900">
              Elige tu modo de entrenamiento
            </h2>
          </div>
          {bestScore !== null && (
            <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2">
              <Award className="h-5 w-5 text-emerald-600" />
              <div>
                <div className="text-[11px] font-semibold text-emerald-700 uppercase">
                  Tu mejor nota
                </div>
                <div className="text-base font-extrabold text-emerald-800 tabular-nums">
                  {bestScore}%
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <button
            type="button"
            onClick={() => startSession("practica")}
            className="group text-left rounded-xl border-2 border-blue-200 bg-blue-50/40 p-5 hover:border-blue-600 hover:bg-blue-50/80 transition-all cursor-pointer"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600 text-white">
                <BookOpen className="h-5 w-5" />
              </span>
              <span className="rounded-full bg-blue-600 px-2.5 py-0.5 text-[11px] font-bold text-white">
                Recomendado
              </span>
            </div>
            <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-700">
              Modo Práctica Guiada
            </h3>
            <p className="mt-1 text-sm text-slate-600 leading-relaxed">
              Corrección inmediata tras cada pregunta con explicación detallada y sin límite de tiempo.
            </p>
            <div className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-blue-600">
              <span>Empezar práctica ({questions.length} preguntas)</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </div>
          </button>

          <button
            type="button"
            onClick={() => startSession("examen")}
            className="group text-left rounded-xl border-2 border-slate-200 bg-white p-5 hover:border-slate-900 hover:bg-slate-50 transition-all cursor-pointer"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-slate-900 text-white">
                <Clock className="h-5 w-5" />
              </span>
              <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-700">
                Mínimo {passingScorePercent}%
              </span>
            </div>
            <h3 className="text-base font-bold text-slate-900">
              Modo Examen Real
            </h3>
            <p className="mt-1 text-sm text-slate-600 leading-relaxed">
              Con cronómetro regresivo y sin pistas hasta entregar. Ideal para medir si ya apruebas hoy.
            </p>
            <div className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-slate-900">
              <Play className="h-4 w-4" />
              <span>Iniciar simulacro cronometrado</span>
            </div>
          </button>
        </div>

        <p className="text-xs text-slate-500">
          Atajos de teclado: pulsa <kbd className="rounded border border-slate-300 bg-slate-100 px-1.5 py-0.5 font-mono text-[11px]">1</kbd>–
          <kbd className="rounded border border-slate-300 bg-slate-100 px-1.5 py-0.5 font-mono text-[11px]">4</kbd> para responder y{" "}
          <kbd className="rounded border border-slate-300 bg-slate-100 px-1.5 py-0.5 font-mono text-[11px]">Enter</kbd> para avanzar.
        </p>
      </div>
    );
  }

  if (phase === "results") {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
          <div className="flex items-center gap-4">
            <div
              className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl ${
                results.passed
                  ? "bg-emerald-100 text-emerald-700"
                  : "bg-rose-100 text-rose-700"
              }`}
            >
              {results.passed ? (
                <Award className="h-9 w-9" />
              ) : (
                <AlertTriangle className="h-9 w-9" />
              )}
            </div>
            <div>
              <span
                className={`inline-flex items-center rounded-full px-3 py-0.5 text-xs font-extrabold uppercase tracking-wide ${
                  results.passed
                    ? "bg-emerald-100 text-emerald-800"
                    : "bg-rose-100 text-rose-800"
                }`}
              >
                {results.passed ? "APROBADO" : "NECESITAS REPASAR"}
              </span>
              <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-slate-900 tabular-nums">
                {results.pct}% ({results.correctCount} de {activeQuestions.length})
              </h2>
              <p className="text-sm text-slate-600">
                Umbral oficial de aprobación: <strong>{passingScorePercent}%</strong>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 no-print">
            <button
              type="button"
              onClick={handleCopyShare}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              {copied ? <Copy className="h-4 w-4 text-emerald-600" /> : <Share2 className="h-4 w-4" />}
              <span>{copied ? "¡Copiado!" : "Copiar resultado"}</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <Printer className="h-4 w-4" />
              <span>Guardar PDF</span>
            </button>
          </div>
        </div>

        {/* Topic Breakdown */}
        <div className="mt-6">
          <h3 className="text-sm font-bold text-slate-900 mb-3">
            Rendimiento por tema
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {results.topicBreakdown.map(([topic, stat]) => {
              const topicPct = Math.round((stat.correct / stat.total) * 100);
              return (
                <div
                  key={topic}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5"
                >
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
                    <span className="truncate pr-2">{topic}</span>
                    <span className="tabular-nums font-bold">
                      {stat.correct}/{stat.total}
                    </span>
                  </div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                    <div
                      className={`h-full rounded-full ${
                        topicPct >= passingScorePercent
                          ? "bg-emerald-500"
                          : "bg-amber-500"
                      }`}
                      style={{ width: `${topicPct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex flex-wrap gap-3 no-print">
          {results.wrongQuestions.length > 0 && (
            <button
              type="button"
              onClick={() => startSession("practica", results.wrongQuestions)}
              className="inline-flex items-center gap-2 rounded-xl bg-rose-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-rose-700 cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Repasar solo mis {results.wrongQuestions.length} errores</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => startSession(mode, questions)}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-blue-700 cursor-pointer"
          >
            <Play className="h-4 w-4" />
            <span>Hacer simulacro completo otra vez</span>
          </button>
        </div>

        {/* Full Question Review */}
        <div className="mt-8 space-y-4">
          <h3 className="text-sm font-bold text-slate-900">
            Revisión detallada pregunta por pregunta
          </h3>
          {activeQuestions.map((q, idx) => {
            const userAns = answers[q.id];
            const isCorrect = userAns === q.correctIndex;
            return (
              <div
                key={q.id}
                className={`rounded-xl border p-4 ${
                  isCorrect
                    ? "border-emerald-200 bg-emerald-50/30"
                    : "border-rose-200 bg-rose-50/40"
                }`}
              >
                <div className="flex items-start gap-2.5">
                  {isCorrect ? (
                    <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="h-5 w-5 text-rose-600 shrink-0 mt-0.5" />
                  )}
                  <div className="flex-1 text-sm">
                    <p className="font-bold text-slate-900">
                      {idx + 1}. {q.question}
                    </p>
                    {!isCorrect && (
                      <p className="mt-1.5 text-rose-700">
                        Tu respuesta:{" "}
                        <strong>
                          {userAns !== undefined ? q.options[userAns] : "Sin responder"}
                        </strong>
                      </p>
                    )}
                    <p className="mt-1 text-emerald-800">
                      Respuesta correcta: <strong>{q.options[q.correctIndex]}</strong>
                    </p>
                    <p className="mt-2 rounded-lg bg-white/80 p-2.5 text-xs leading-relaxed text-slate-700 border border-slate-200/70">
                      <strong>Explicación:</strong> {q.explanation}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // Active phase
  const progressPct = Math.round(((currentIndex + 1) / activeQuestions.length) * 100);
  const showFeedbackNow = mode === "practica" && isAnswered;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2">
          <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-700 tabular-nums">
            Pregunta {currentIndex + 1} / {activeQuestions.length}
          </span>
          <span className="rounded-lg bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">
            {currentQuestion.topic}
          </span>
          {currentQuestion.difficulty === "trampa" && (
            <span className="inline-flex items-center gap-1 rounded-lg bg-amber-50 border border-amber-200 px-2.5 py-1 text-xs font-bold text-amber-800">
              <AlertTriangle className="h-3.5 w-3.5" />
              Pregunta Trampa
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {mode === "examen" && (
            <span
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-bold tabular-nums ${
                secondsLeft < 60
                  ? "bg-rose-100 text-rose-700"
                  : "bg-slate-900 text-white"
              }`}
            >
              <Clock className="h-3.5 w-3.5" />
              {formatTimer(secondsLeft)}
            </span>
          )}
          <button
            type="button"
            onClick={() =>
              setFlagged((prev) => ({
                ...prev,
                [currentQuestion.id]: !prev[currentQuestion.id],
              }))
            }
            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
              flagged[currentQuestion.id]
                ? "border-amber-400 bg-amber-50 text-amber-800"
                : "border-slate-200 text-slate-500 hover:bg-slate-50"
            }`}
            title="Marcar para revisar"
          >
            <Flag className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Marcar</span>
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 mb-6">
        <div
          className="h-full rounded-full bg-blue-600 transition-all duration-300"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Question Text */}
      <h2 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug mb-5">
        {currentQuestion.question}
      </h2>

      {/* Options */}
      <div className="space-y-3">
        {currentQuestion.options.map((opt, idx) => {
          const isSelected = selectedOption === idx;
          const isCorrectOption = idx === currentQuestion.correctIndex;

          let cardClass =
            "border-slate-200 bg-white hover:border-blue-400 hover:bg-blue-50/30 text-slate-800";

          if (showFeedbackNow) {
            if (isCorrectOption) {
              cardClass =
                "border-emerald-500 bg-emerald-50/70 text-emerald-950 ring-1 ring-emerald-500";
            } else if (isSelected && !isCorrectOption) {
              cardClass =
                "border-rose-500 bg-rose-50/70 text-rose-950 ring-1 ring-rose-500";
            } else {
              cardClass = "border-slate-200 bg-slate-50/50 text-slate-400";
            }
          } else if (isSelected) {
            cardClass =
              "border-blue-600 bg-blue-50/70 text-blue-950 ring-1 ring-blue-600";
          }

          return (
            <button
              key={idx}
              type="button"
              onClick={() => handleSelectOption(idx)}
              className={`w-full flex items-start gap-3.5 rounded-xl border-2 p-4 text-left transition-all cursor-pointer ${cardClass}`}
            >
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-extrabold ${
                  showFeedbackNow && isCorrectOption
                    ? "bg-emerald-600 text-white"
                    : showFeedbackNow && isSelected && !isCorrectOption
                    ? "bg-rose-600 text-white"
                    : isSelected
                    ? "bg-blue-600 text-white"
                    : "bg-slate-100 text-slate-700"
                }`}
              >
                {OPTION_LETTERS[idx]}
              </span>
              <span className="text-sm sm:text-base font-medium leading-snug pt-0.5 flex-1">
                {opt}
              </span>
              {showFeedbackNow && isCorrectOption && (
                <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
              )}
              {showFeedbackNow && isSelected && !isCorrectOption && (
                <XCircle className="h-5 w-5 text-rose-600 shrink-0 mt-0.5" />
              )}
            </button>
          );
        })}
      </div>

      {/* Instant Explanation in Practice Mode */}
      {showFeedbackNow && (
        <div
          className={`mt-5 rounded-xl border p-4 text-sm leading-relaxed ${
            selectedOption === currentQuestion.correctIndex
              ? "border-emerald-200 bg-emerald-50/60 text-emerald-950"
              : "border-amber-200 bg-amber-50/70 text-amber-950"
          }`}
        >
          <div className="font-bold mb-1">
            {selectedOption === currentQuestion.correctIndex
              ? "¡Correcto! Muy bien resuelto."
              : "Respuesta incorrecta — aprende la clave oficial:"}
          </div>
          <p>{currentQuestion.explanation}</p>
        </div>
      )}

      {/* Navigation Footer */}
      <div className="mt-6 flex items-center justify-between pt-4 border-t border-slate-100">
        <button
          type="button"
          onClick={() => setPhase("intro")}
          className="text-xs font-semibold text-slate-500 hover:text-slate-800 cursor-pointer"
        >
          Salir del simulacro
        </button>

        <button
          type="button"
          disabled={!isAnswered}
          onClick={handleNext}
          className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
        >
          <span>
            {currentIndex + 1 === activeQuestions.length
              ? "Ver mi calificación"
              : "Siguiente pregunta"}
          </span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
