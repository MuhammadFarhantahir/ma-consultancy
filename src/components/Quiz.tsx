"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  Mail,
  MessageCircle,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { QUESTIONS, scorePercent, bandFor } from "@/lib/assessment";
import { SITE, wa } from "@/lib/site";
import AnimatedCounter from "./AnimatedCounter";

const SUMMARY_LABELS: Record<string, string> = {
  destination: "Destination",
  goal: "Goal",
  age: "Age",
  education: "Education",
  english: "English",
  experience: "Experience",
  funds: "Funds",
  timeline: "Timeline",
};

const RADIUS = 54;
const CIRC = 2 * Math.PI * RADIUS;

export default function Quiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<(string | null)[]>(
    Array(QUESTIONS.length).fill(null)
  );
  const [weights, setWeights] = useState<number[]>(
    Array(QUESTIONS.length).fill(0)
  );
  const [flash, setFlash] = useState<number | null>(null);
  const [name, setName] = useState("");
  const [ringOn, setRingOn] = useState(false);

  const done = step >= QUESTIONS.length;
  const pct = scorePercent(weights);
  const band = bandFor(pct);

  useEffect(() => {
    if (!done) return;
    const t = setTimeout(() => setRingOn(true), 150);
    return () => clearTimeout(t);
  }, [done]);

  const pick = (optionIdx: number) => {
    if (flash !== null) return;
    const q = QUESTIONS[step];
    const opt = q.options[optionIdx];
    setAnswers((a) => a.map((v, i) => (i === step ? opt.label : v)));
    setWeights((w) => w.map((v, i) => (i === step ? opt.weight : v)));
    setFlash(optionIdx);
    setTimeout(() => {
      setFlash(null);
      setStep((s) => s + 1);
    }, 260);
  };

  const reset = () => {
    setStep(0);
    setAnswers(Array(QUESTIONS.length).fill(null));
    setWeights(Array(QUESTIONS.length).fill(0));
    setName("");
    setRingOn(false);
  };

  const message = () => {
    const lines = [
      "🌍 *Free Visa Assessment — My Results*",
      "",
      `📊 Score: ${pct}% — ${band.title}`,
      "",
      ...QUESTIONS.map(
        (q, i) => `• ${SUMMARY_LABELS[q.id]}: ${answers[i] ?? "—"}`
      ),
    ];
    if (name.trim()) lines.push("", `👤 Name: ${name.trim()}`);
    lines.push("", "Please guide me on my next steps!");
    return lines.join("\n");
  };

  /* ---------------- Results ---------------- */
  if (done) {
    const offset = ringOn ? CIRC * (1 - pct / 100) : CIRC;
    return (
      <div className="quiz-in mx-auto max-w-xl">
        <div className="glass relative overflow-hidden rounded-[2rem] p-8 text-center sm:p-10">
          <div
            className="absolute -top-24 left-1/2 h-48 w-96 -translate-x-1/2 rounded-full bg-violet-600/25 blur-3xl"
            aria-hidden
          />

          {/* Score ring */}
          <div className="relative mx-auto size-36">
            <svg viewBox="0 0 128 128" className="size-full -rotate-90">
              <circle
                cx="64"
                cy="64"
                r={RADIUS}
                fill="none"
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="10"
              />
              <circle
                cx="64"
                cy="64"
                r={RADIUS}
                fill="none"
                stroke="url(#scoreGradient)"
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={CIRC}
                strokeDashoffset={offset}
                style={{
                  transition:
                    "stroke-dashoffset 1.3s cubic-bezier(0.16, 1, 0.3, 1)",
                }}
              />
              <defs>
                <linearGradient
                  id="scoreGradient"
                  x1="0"
                  y1="0"
                  x2="1"
                  y2="1"
                >
                  <stop offset="0%" stopColor="#3b82f6" />
                  <stop offset="50%" stopColor="#8b5cf6" />
                  <stop offset="100%" stopColor="#d946ef" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 grid place-items-center">
              <AnimatedCounter
                target={pct}
                suffix="%"
                duration={1300}
                className="font-display text-4xl font-bold text-white"
              />
            </div>
          </div>

          <h2 className="mt-6 text-2xl font-bold text-white sm:text-3xl">
            {band.title}
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-zinc-400">
            {band.blurb}
          </p>

          {/* Answer recap */}
          <div className="mt-7 flex flex-wrap justify-center gap-2">
            {QUESTIONS.map((q, i) => (
              <span
                key={q.id}
                className="glass rounded-full px-3 py-1.5 text-xs text-zinc-300"
              >
                <span className="text-zinc-500">{SUMMARY_LABELS[q.id]}:</span>{" "}
                {answers[i]}
              </span>
            ))}
          </div>

          {/* Optional name */}
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name (optional)"
            className="glass mt-8 w-full rounded-full px-6 py-3.5 text-sm text-white placeholder:text-zinc-500 focus:border-violet-400/60 focus:outline-none"
          />

          {/* Handoff */}
          <div className="mt-4 space-y-3">
            <a
              href={wa(message())}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2.5 rounded-full bg-emerald-500 px-7 py-4 text-sm font-semibold text-ink-950 shadow-[0_10px_40px_-10px_rgba(16,185,129,0.6)] transition-all duration-300 hover:scale-[1.02] hover:bg-emerald-400"
            >
              <MessageCircle className="size-5" aria-hidden />
              Send my results on WhatsApp — get expert advice
            </a>
            <a
              href={`mailto:${SITE.email}?subject=${encodeURIComponent(
                "Free Visa Assessment Results"
              )}&body=${encodeURIComponent(message().replace(/\*/g, ""))}`}
              className="glass flex w-full items-center justify-center gap-2.5 rounded-full px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-white/10"
            >
              <Mail className="size-4.5" aria-hidden />
              Email my results instead
            </a>
            <button
              type="button"
              onClick={reset}
              className="mx-auto flex items-center gap-2 pt-1 text-xs font-medium text-zinc-500 transition-colors hover:text-white"
            >
              <RotateCcw className="size-3.5" aria-hidden />
              Retake assessment
            </button>
          </div>
        </div>

        <p className="mt-6 text-center text-xs leading-relaxed text-zinc-500">
          This is an indicative profile score, not a visa decision. A consultant
          reviews your full situation before recommending any application.
        </p>
      </div>
    );
  }

  /* ---------------- Questions ---------------- */
  const q = QUESTIONS[step];
  return (
    <div className="mx-auto max-w-xl">
      {/* Progress */}
      <div className="mb-10">
        <div className="flex items-center justify-between text-xs font-medium text-zinc-500">
          <span>
            Question {step + 1} of {QUESTIONS.length}
          </span>
          <span className="flex items-center gap-1.5">
            <Sparkles className="size-3.5 text-violet-400" aria-hidden />
            ~60 seconds
          </span>
        </div>
        <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-white/5">
          <div
            className="h-full rounded-full bg-gradient-to-r from-blue-500 via-violet-500 to-fuchsia-500 transition-all duration-500 ease-out"
            style={{ width: `${(step / QUESTIONS.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Step (keyed so entrance animation replays) */}
      <div key={step} className="quiz-in">
        <h2 className="text-center text-2xl font-bold text-white sm:text-3xl">
          {q.title}
        </h2>
        {q.subtitle && (
          <p className="mt-2 text-center text-sm text-zinc-400">{q.subtitle}</p>
        )}

        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          {q.options.map((opt, i) => (
            <button
              key={opt.label}
              type="button"
              onClick={() => pick(i)}
              className={`glass flex items-center gap-3.5 rounded-2xl px-5 py-4 text-left text-[0.95rem] font-medium transition-all duration-200 ${
                flash === i
                  ? "scale-[1.02] border-violet-400/80 bg-violet-500/25 text-white"
                  : "text-zinc-200 hover:border-violet-400/40 hover:bg-white/[0.07] hover:text-white"
              }`}
            >
              <span
                className={`grid size-9 shrink-0 place-items-center rounded-xl text-base ${
                  flash === i
                    ? "bg-violet-500/40"
                    : "bg-white/5"
                }`}
                aria-hidden
              >
                {opt.emoji ?? String.fromCharCode(65 + i)}
              </span>
              {opt.label}
            </button>
          ))}
        </div>

        <div className="mt-8 flex items-center justify-between">
          {step > 0 ? (
            <button
              type="button"
              onClick={() => setStep((s) => s - 1)}
              className="flex items-center gap-2 text-sm font-medium text-zinc-500 transition-colors hover:text-white"
            >
              <ArrowLeft className="size-4" aria-hidden />
              Back
            </button>
          ) : (
            <Link
              href="/"
              className="flex items-center gap-2 text-sm font-medium text-zinc-500 transition-colors hover:text-white"
            >
              <ArrowLeft className="size-4" aria-hidden />
              Home
            </Link>
          )}
          <span className="text-xs text-zinc-600">
            Free · No login · Instant result
          </span>
        </div>
      </div>
    </div>
  );
}
