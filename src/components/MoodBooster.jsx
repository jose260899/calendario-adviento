import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Sparkles, HeartHandshake } from 'lucide-react';

export default function MoodBooster({ messages, buttonText }) {
  const [index, setIndex] = useState(-1);
  const [clickCount, setClickCount] = useState(0);

  const handlePress = () => {
    if (!messages || messages.length === 0) return;

    setIndex((prev) => (prev + 1) % messages.length);
    setClickCount((prev) => prev + 1);

    confetti({
      particleCount: 45,
      spread: 65,
      origin: { y: 0.65 },
      colors: ['#ff85a1', '#ffd1dc', '#f75c82', '#fff0f5', '#d4af37']
    });
  };

  const currentMsg = index >= 0 ? messages[index] : null;

  return (
    <div className="space-y-4 text-center">
      {/* Big Emergency Coquette Button */}
      <div className="py-2 flex flex-col items-center">
        <button
          type="button"
          onClick={handlePress}
          className="group relative w-44 h-44 rounded-full bg-gradient-to-br from-coquette-400 via-rose-400 to-coquette-500 p-2 shadow-coquette-lg hover:scale-105 active:scale-95 transition-all duration-200 select-none"
        >
          <div className="w-full h-full rounded-full border-2 border-dashed border-white/80 flex flex-col items-center justify-center px-4 text-white gap-1.5">
            <span className="text-3xl group-active:scale-125 transition-transform">
              🎀
            </span>
            <span className="font-serif font-bold text-sm leading-tight drop-shadow-xs">
              {buttonText || 'Botón Anti-Mala Llets'}
            </span>
            <span className="text-[10px] uppercase tracking-wider font-semibold bg-white/25 px-2.5 py-0.5 rounded-full">
              ¡Púlsame! ✨
            </span>
          </div>
        </button>
      </div>

      {/* Output Card */}
      {currentMsg ? (
        <div
          key={clickCount}
          className="bg-gradient-to-b from-coquette-50 to-white border-2 border-coquette-200 rounded-2xl p-4 shadow-sm space-y-1.5 animate-scale-up"
        >
          <div className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-coquette-100 text-coquette-700 rounded-full text-[10px] font-bold uppercase tracking-wider">
            <Sparkles className="w-3 h-3" />
            <span>Dosis #{clickCount} de buen rollo</span>
          </div>
          <p className="text-2xl leading-none pt-1">{currentMsg.emoji}</p>
          <p className="text-xs sm:text-sm font-medium text-coquette-900 leading-relaxed">
            {currentMsg.text}
          </p>
        </div>
      ) : (
        <div className="bg-coquette-50/60 border border-dashed border-coquette-200 rounded-2xl p-3 text-xs text-coquette-700 flex items-center justify-center gap-1.5">
          <HeartHandshake className="w-4 h-4 text-coquette-500 shrink-0" />
          <span>Úsalo cada vez que te entre el modo mala llets (o cuando te apetezca) 💕</span>
        </div>
      )}
    </div>
  );
}
