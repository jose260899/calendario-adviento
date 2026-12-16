import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { CheckCircle2, Sparkles } from 'lucide-react';

export default function CoupleQuiz({ day, questions, reward }) {
  const storageKey = `adviento_coquette_quiz_${day}`;

  const [answers, setAnswers] = useState(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      setAnswers(saved ? JSON.parse(saved) : []);
    } catch {
      setAnswers([]);
    }
  }, [day, storageKey]);

  const currentStep = answers.length;
  const isFinished = questions.length > 0 && currentStep >= questions.length;

  const handleSelect = (optionLabel) => {
    if (isFinished) return;
    const next = [...answers, optionLabel];
    setAnswers(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {}

    if (next.length >= questions.length) {
      confetti({
        particleCount: 85,
        spread: 75,
        origin: { y: 0.6 },
        colors: ['#ff85a1', '#ffd1dc', '#f75c82', '#fff0f5', '#d4af37']
      });
    }
  };

  if (isFinished) {
    return (
      <div className="bg-gradient-to-b from-coquette-50 to-white border-2 border-dashed border-coquette-300 rounded-2xl p-4 text-center space-y-2.5 shadow-inner animate-scale-up">
        <div className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-coquette-600 text-white rounded-full text-[10px] font-bold uppercase tracking-wider">
          <CheckCircle2 className="w-3 h-3" />
          <span>¡Quiz Completado!</span>
        </div>
        <p className="text-3xl leading-none pt-1">{reward.emoji || '😘'}</p>
        <h4 className="font-serif text-base font-bold text-coquette-900 leading-snug">
          {reward.title}
        </h4>
        <p className="text-xs text-neutral-600 leading-relaxed">
          {reward.description}
        </p>
        {reward.footer && (
          <p className="text-[11px] font-semibold text-coquette-600 pt-1">
            {reward.footer}
          </p>
        )}
      </div>
    );
  }

  const currentQ = questions[currentStep];
  const progressPct = Math.round((currentStep / questions.length) * 100);

  return (
    <div className="space-y-3.5">
      {/* Progress */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-[11px] font-semibold text-coquette-700">
          <span className="inline-flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-coquette-500" />
            Pregunta {currentStep + 1} de {questions.length}
          </span>
          <span className="font-mono text-coquette-500">{progressPct}%</span>
        </div>
        <div className="w-full h-2 bg-coquette-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-coquette-400 to-coquette-500 rounded-full transition-all duration-300"
            style={{ width: `${Math.max(progressPct, 8)}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      <div className="bg-coquette-50/70 border border-coquette-200 rounded-2xl p-4 space-y-3">
        <p className="font-serif text-sm sm:text-base font-bold text-coquette-900 text-center leading-snug">
          {currentQ.question}
        </p>

        <div className="space-y-2">
          {currentQ.options.map((opt) => (
            <button
              key={opt.label}
              type="button"
              onClick={() => handleSelect(opt.label)}
              className="w-full py-2.5 px-3.5 rounded-xl bg-white border border-coquette-200 text-xs font-semibold text-coquette-800 hover:bg-coquette-100 hover:border-coquette-300 active:scale-98 transition-all text-left flex items-center gap-2.5 shadow-xs"
            >
              <span className="text-lg leading-none">{opt.emoji}</span>
              <span>{opt.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
