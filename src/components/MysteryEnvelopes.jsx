import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { CheckCircle2, Lock, Sparkles } from 'lucide-react';

export default function MysteryEnvelopes({ day, envelopes }) {
  const storageKey = `adviento_coquette_envelope_${day}`;

  const [picked, setPicked] = useState(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      setPicked(saved ? JSON.parse(saved) : null);
    } catch {
      setPicked(null);
    }
  }, [day, storageKey]);

  const handlePick = (slotIndex) => {
    if (picked !== null || !envelopes || envelopes.length === 0) return;

    const prizeIndex = Math.floor(Math.random() * envelopes.length);
    const result = { slotIndex, prizeIndex };
    setPicked(result);

    try {
      localStorage.setItem(storageKey, JSON.stringify(result));
    } catch {}

    confetti({
      particleCount: 85,
      spread: 75,
      origin: { y: 0.6 },
      colors: ['#ff85a1', '#ffd1dc', '#f75c82', '#fff0f5', '#d4af37']
    });
  };

  const wonEnvelope = picked !== null ? envelopes[picked.prizeIndex] : null;

  return (
    <div className="space-y-4">
      {/* 3 Mystery Envelopes Row */}
      <div className="grid grid-cols-3 gap-2.5">
        {[0, 1, 2].map((slotIdx) => {
          const isChosen = picked?.slotIndex === slotIdx;
          const isDisabled = picked !== null;

          return (
            <button
              key={slotIdx}
              type="button"
              disabled={isDisabled}
              onClick={() => handlePick(slotIdx)}
              className={`relative rounded-2xl p-3 border-2 flex flex-col items-center justify-center gap-1.5 transition-all duration-300 aspect-[4/5] select-none ${
                isChosen
                  ? 'border-coquette-500 bg-gradient-to-b from-coquette-100 to-white shadow-coquette scale-105'
                  : isDisabled
                  ? 'border-coquette-100 bg-neutral-50 opacity-45 cursor-not-allowed'
                  : 'border-coquette-300 bg-gradient-to-b from-pink-50 to-rose-100/70 shadow-sm hover:-translate-y-1 hover:shadow-coquette active:scale-95 cursor-pointer'
              }`}
            >
              <span className="text-3xl leading-none">
                {isChosen ? '💌' : isDisabled ? '🔒' : '✉️'}
              </span>
              <span className="text-[11px] font-bold text-coquette-800">
                Sobre {slotIdx + 1}
              </span>
              {!isDisabled && (
                <span className="text-[9px] text-coquette-500 font-semibold uppercase tracking-wider">
                  Abrir 🎀
                </span>
              )}
              {isChosen && (
                <span className="text-[9px] bg-coquette-500 text-white px-2 py-0.5 rounded-full font-bold">
                  ¡Elegido!
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Prompt or Revealed Prize */}
      {wonEnvelope ? (
        <div className="bg-gradient-to-b from-coquette-50 to-white border-2 border-dashed border-coquette-300 rounded-2xl p-4 text-center space-y-1.5 shadow-inner animate-scale-up">
          <div className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-coquette-600 text-white rounded-full text-[10px] font-bold uppercase tracking-wider">
            <CheckCircle2 className="w-3 h-3" />
            <span>¡Sobre Abierto!</span>
          </div>
          <p className="text-3xl leading-none pt-1">{wonEnvelope.emoji}</p>
          <h4 className="font-serif text-base font-bold text-coquette-900">
            {wonEnvelope.title}
          </h4>
          <p className="text-xs text-neutral-600 leading-relaxed">
            {wonEnvelope.description}
          </p>
          {wonEnvelope.footer && (
            <p className="text-[11px] font-semibold text-coquette-600 pt-1">
              {wonEnvelope.footer}
            </p>
          )}
        </div>
      ) : (
        <div className="flex items-center justify-center gap-1.5 text-[11px] text-coquette-600 font-medium">
          <Sparkles className="w-3.5 h-3.5" />
          <span>¡Solo puedes abrir uno! Elige tu sobre favorito</span>
        </div>
      )}
    </div>
  );
}
