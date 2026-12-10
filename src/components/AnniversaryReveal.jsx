import React, { useState, useRef, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Heart, Sparkles } from 'lucide-react';

export default function AnniversaryReveal({ day, content }) {
  const storageKey = `adviento_coquette_anniversary_${day}`;
  const [isOpened, setIsOpened] = useState(() => {
    try {
      return localStorage.getItem(storageKey) === 'true';
    } catch {
      return false;
    }
  });
  const [progress, setProgress] = useState(0);
  const [isHolding, setIsHolding] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    try {
      setIsOpened(localStorage.getItem(storageKey) === 'true');
    } catch {
      setIsOpened(false);
    }
    setProgress(0);
    setIsHolding(false);
  }, [day, storageKey]);

  const fireAnniversaryConfetti = () => {
    const colors = ['#ff85a1', '#ffd1dc', '#f75c82', '#d4af37', '#fff0f5'];
    confetti({
      particleCount: 90,
      spread: 80,
      origin: { y: 0.55 },
      colors
    });
    setTimeout(() => {
      confetti({ particleCount: 50, angle: 60, spread: 55, origin: { x: 0 }, colors });
      confetti({ particleCount: 50, angle: 120, spread: 55, origin: { x: 1 }, colors });
    }, 250);
  };

  const stopHolding = () => {
    setIsHolding(false);
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (!isOpened) {
      setProgress(0);
    }
  };

  const startHolding = () => {
    if (isOpened) return;
    setIsHolding(true);
    const start = Date.now();
    const duration = 1400; // 1.4 seconds hold

    timerRef.current = setInterval(() => {
      const elapsed = Date.now() - start;
      const pct = Math.min(100, (elapsed / duration) * 100);
      setProgress(pct);

      if (pct >= 100) {
        clearInterval(timerRef.current);
        timerRef.current = null;
        setIsHolding(false);
        setIsOpened(true);
        try {
          localStorage.setItem(storageKey, 'true');
        } catch {}
        fireAnniversaryConfetti();
      }
    }, 20);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  if (!isOpened) {
    return (
      <div className="bg-gradient-to-b from-rose-50 via-pink-50 to-amber-50/40 border-2 border-coquette-300 rounded-2xl p-5 text-center space-y-4 shadow-inner select-none">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/90 border border-coquette-200 rounded-full text-[11px] font-bold text-coquette-700 shadow-xs">
          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
          <span>{content.lockBadge || '11 de Diciembre • ¡2 Años Juntos!'}</span>
        </div>

        <p className="text-xs text-coquette-900/80 leading-relaxed px-2">
          {content.lockPrompt || 'Hoy es un día muy especial… mantén pulsado el corazón para abrir tu sorpresa 💕'}
        </p>

        {/* Hold-to-open Heart Button */}
        <div className="flex flex-col items-center gap-3 py-2">
          <button
            type="button"
            onPointerDown={startHolding}
            onPointerUp={stopHolding}
            onPointerLeave={stopHolding}
            onPointerCancel={stopHolding}
            className={`relative w-24 h-24 rounded-full flex items-center justify-center transition-transform duration-200 touch-none select-none shadow-coquette-lg ${
              isHolding ? 'scale-110' : 'hover:scale-105 active:scale-95 animate-pulse-subtle'
            }`}
            style={{
              background: `conic-gradient(#f43f5e ${progress * 3.6}deg, #ffe4e6 0deg)`
            }}
            aria-label="Mantén pulsado el corazón para abrir"
          >
            <div className="w-20 h-20 rounded-full bg-white flex flex-col items-center justify-center shadow-inner">
              <Heart
                className={`w-9 h-9 transition-colors ${
                  isHolding ? 'fill-rose-500 text-rose-500' : 'fill-coquette-400 text-coquette-500'
                }`}
              />
              <span className="text-[9px] font-bold text-coquette-700 mt-0.5 uppercase tracking-wider">
                {isHolding ? `${Math.round(progress)}%` : 'Mantén'}
              </span>
            </div>
          </button>

          <p className="text-[11px] text-coquette-600 font-medium">
            {isHolding ? '¡Sigue pulsando… ✨!' : 'Mantén pulsado el corazón 1 segundo'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3.5 animate-scale-up">
      {/* Anniversary Banner */}
      <div className="text-center">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-gradient-to-r from-rose-400 via-coquette-500 to-amber-400 text-white rounded-full text-[11px] font-bold shadow-sm">
          <span>💖</span>
          <span>{content.anniversaryTag || '¡Felices 2 Años Juntos!'}</span>
          <span>💖</span>
        </span>
      </div>

      {/* Polaroid Photo */}
      {content.imageUrl && (
        <div className="bg-white p-3 pb-4 rounded-xl shadow-md border border-coquette-200 w-full transform rotate-[-0.7deg] transition-transform hover:rotate-0">
          <div className="aspect-[4/3] w-full overflow-hidden rounded-lg bg-pink-50 relative">
            <img
              src={content.imageUrl}
              alt={content.imageCaption || 'Nuestro 2º aniversario'}
              className={`w-full h-full object-cover ${content.imagePosition || 'object-center'}`}
            />
            <div className="absolute top-2 left-2 bg-white/90 backdrop-blur-xs text-[10px] font-bold text-coquette-700 px-2 py-0.5 rounded-full shadow-xs">
              🥂 2 Años
            </div>
          </div>
          {(content.imageCaption || content.polaroidDate) && (
            <div className="mt-2.5 text-center">
              {content.imageCaption && (
                <p className="font-cursive text-xl text-coquette-800 leading-tight">
                  {content.imageCaption}
                </p>
              )}
              {content.polaroidDate && (
                <p className="text-[10px] text-neutral-400 mt-0.5 font-mono uppercase">
                  {content.polaroidDate}
                </p>
              )}
            </div>
          )}
        </div>
      )}

      {/* Anniversary Phrase / Message */}
      {content.phrase && (
        <div className="paper-card border border-coquette-200 rounded-2xl p-4 text-center space-y-2 shadow-sm">
          <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed whitespace-pre-line font-medium">
            {content.phrase}
          </p>
          {content.quote && (
            <p className="font-serif italic text-xs font-bold text-coquette-700 pt-1">
              {content.quote}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
