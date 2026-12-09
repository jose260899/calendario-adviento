import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

export default function MemoryTrap({ day, photos, question, options, footerReward }) {
  const storageKey = `adviento_coquette_trap_${day}`;
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState(() => {
    try {
      const val = localStorage.getItem(storageKey);
      return val !== null ? Number(val) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    setCurrentIdx(0);
    try {
      const val = localStorage.getItem(storageKey);
      setSelectedIdx(val !== null ? Number(val) : null);
    } catch {
      setSelectedIdx(null);
    }
  }, [day, storageKey]);

  const handleAnswer = (idx) => {
    if (selectedIdx !== null) return;
    setSelectedIdx(idx);
    try {
      localStorage.setItem(storageKey, String(idx));
    } catch {}
    confetti({
      particleCount: 75,
      spread: 75,
      origin: { y: 0.65 },
      colors: ['#ff85a1', '#ffd1dc', '#f75c82', '#fff0f5', '#d4af37']
    });
  };

  const prevPhoto = () => {
    setCurrentIdx((prev) => (prev === 0 ? photos.length - 1 : prev - 1));
  };

  const nextPhoto = () => {
    setCurrentIdx((prev) => (prev === photos.length - 1 ? 0 : prev + 1));
  };

  const currentPhoto = photos[currentIdx] || {};
  const chosenOption = selectedIdx !== null ? options[selectedIdx] : null;

  return (
    <div className="space-y-3.5">
      {/* Polaroid Carousel */}
      <div className="bg-white p-2.5 pb-4 rounded-xl shadow-md border border-neutral-200 w-full transform rotate-[-0.5deg] transition-transform hover:rotate-0">
        <div className="aspect-[4/5] w-full overflow-hidden rounded-lg bg-pink-50 relative">
          <img
            src={currentPhoto.imageUrl}
            alt={currentPhoto.caption || 'Recuerdo de los inicios'}
            className="w-full h-full object-cover"
          />

          <div className="absolute top-2 left-2 bg-white/90 backdrop-blur-xs text-[10px] font-bold text-coquette-700 px-2 py-0.5 rounded-full shadow-xs">
            📸 Foto {currentIdx + 1} de {photos.length}
          </div>

          {photos.length > 1 && (
            <>
              <button
                type="button"
                onClick={prevPhoto}
                className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/85 backdrop-blur-xs text-coquette-700 flex items-center justify-center shadow hover:bg-white active:scale-95 transition-all"
                aria-label="Foto anterior"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={nextPhoto}
                className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/85 backdrop-blur-xs text-coquette-700 flex items-center justify-center shadow hover:bg-white active:scale-95 transition-all"
                aria-label="Siguiente foto"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </>
          )}
        </div>

        <div className="mt-2.5 text-center space-y-1">
          {currentPhoto.caption && (
            <p className="font-cursive text-xl text-coquette-800 leading-tight">
              {currentPhoto.caption}
            </p>
          )}
          {photos.length > 1 && (
            <div className="flex items-center justify-center gap-1.5 pt-1">
              {photos.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setCurrentIdx(idx)}
                  className={`h-1.5 rounded-full transition-all ${
                    idx === currentIdx ? 'w-5 bg-coquette-500' : 'w-1.5 bg-coquette-200'
                  }`}
                  aria-label={`Ver foto ${idx + 1}`}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Trap Question or Revealed Plot Twist */}
      {chosenOption ? (
        <div className="bg-gradient-to-b from-coquette-50 to-white border-2 border-dashed border-coquette-300 rounded-2xl p-4 text-center space-y-2 shadow-inner animate-scale-up">
          <div className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-coquette-600 text-white rounded-full text-[10px] font-bold uppercase tracking-wider">
            <Sparkles className="w-3 h-3" />
            <span>¡Pillada! Era una trampa 😂</span>
          </div>
          <p className="text-xs text-neutral-700 leading-relaxed font-medium">
            {chosenOption.trapResponse}
          </p>
          {footerReward && (
            <p className="text-[11px] font-bold text-coquette-700 bg-coquette-100/80 px-3 py-1.5 rounded-xl inline-block">
              {footerReward}
            </p>
          )}
        </div>
      ) : (
        <div className="bg-coquette-50/70 border border-coquette-200 rounded-2xl p-3.5 space-y-2.5">
          <p className="text-xs font-bold text-coquette-900 text-center leading-snug">
            {question}
          </p>
          <div className="space-y-2">
            {options.map((opt, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleAnswer(idx)}
                className="w-full py-2.5 px-3 rounded-xl bg-white border border-coquette-200 text-xs font-semibold text-coquette-800 hover:bg-coquette-100 hover:border-coquette-300 active:scale-98 transition-all text-left flex items-center gap-2 shadow-xs"
              >
                <span className="text-base leading-none">{opt.emoji}</span>
                <span>{opt.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
