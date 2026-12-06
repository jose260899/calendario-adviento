import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Sparkles, CheckCircle2 } from 'lucide-react';

const SLICE_COLORS = [
  '#ffd1dc',
  '#fff0f5',
  '#fbcfe8',
  '#ffe4e6',
  '#f9a8d4',
  '#fce7f3'
];

function polarToCartesian(cx, cy, r, angleDeg) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad)
  };
}

function createSlicePath(cx, cy, r, startAngle, endAngle) {
  const start = polarToCartesian(cx, cy, r, startAngle);
  const end = polarToCartesian(cx, cy, r, endAngle);
  const largeArc = endAngle - startAngle > 180 ? 1 : 0;
  return `M ${cx} ${cy} L ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 1 ${end.x} ${end.y} Z`;
}

export default function PrizeWheel({ day, prizes, buttonText }) {
  const storageKey = `adviento_coquette_wheel_${day}`;

  const [savedIndex, setSavedIndex] = useState(() => {
    try {
      const val = localStorage.getItem(storageKey);
      return val !== null ? Number(val) : null;
    } catch {
      return null;
    }
  });

  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(() => {
    if (savedIndex !== null && prizes.length > 0) {
      const sliceAngle = 360 / prizes.length;
      return (360 - (savedIndex + 0.5) * sliceAngle) % 360;
    }
    return 0;
  });

  useEffect(() => {
    try {
      const val = localStorage.getItem(storageKey);
      if (val !== null) {
        const idx = Number(val);
        setSavedIndex(idx);
        const sliceAngle = 360 / prizes.length;
        setRotation((360 - (idx + 0.5) * sliceAngle) % 360);
      } else {
        setSavedIndex(null);
        setRotation(0);
      }
    } catch {
      setSavedIndex(null);
      setRotation(0);
    }
    setIsSpinning(false);
  }, [day, prizes.length, storageKey]);

  const sliceAngle = 360 / prizes.length;

  const handleSpin = () => {
    if (isSpinning || savedIndex !== null) return;

    const winnerIdx = Math.floor(Math.random() * prizes.length);
    const jitter = (Math.random() - 0.5) * (sliceAngle * 0.45);
    const targetMod = (((360 - (winnerIdx + 0.5) * sliceAngle + jitter) % 360) + 360) % 360;
    const totalRotation = 360 * 6 + targetMod;

    setIsSpinning(true);
    setRotation(totalRotation);

    setTimeout(() => {
      setIsSpinning(false);
      setSavedIndex(winnerIdx);
      try {
        localStorage.setItem(storageKey, String(winnerIdx));
      } catch {}
      confetti({
        particleCount: 90,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#ff85a1', '#ffd1dc', '#f75c82', '#fff0f5', '#d4af37']
      });
    }, 4300);
  };

  const wonPrize = savedIndex !== null ? prizes[savedIndex] : null;

  return (
    <div className="flex flex-col items-center space-y-3">
      {/* Wheel Container */}
      <div className="relative w-64 h-64 sm:w-72 sm:h-72 flex items-center justify-center">
        {/* Top Pointer */}
        <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 z-20 drop-shadow-md">
          <div className="w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-t-[18px] border-t-coquette-600" />
        </div>

        {/* Outer Decorative Ring */}
        <div className="w-full h-full rounded-full p-2 bg-gradient-to-br from-coquette-300 via-pink-200 to-coquette-400 shadow-coquette-lg">
          <div className="w-full h-full rounded-full overflow-hidden bg-white relative">
            <svg
              viewBox="0 0 300 300"
              className="w-full h-full"
              style={{
                transform: `rotate(${rotation}deg)`,
                transition: isSpinning
                  ? 'transform 4.2s cubic-bezier(0.17, 0.67, 0.12, 0.99)'
                  : 'none'
              }}
            >
              {prizes.map((prize, idx) => {
                const startAngle = idx * sliceAngle;
                const endAngle = (idx + 1) * sliceAngle;
                const midAngle = startAngle + sliceAngle / 2;
                const emojiPos = polarToCartesian(150, 150, 108, midAngle);
                const textPos = polarToCartesian(150, 150, 74, midAngle);

                return (
                  <g key={prize.label}>
                    <path
                      d={createSlicePath(150, 150, 148, startAngle, endAngle)}
                      fill={SLICE_COLORS[idx % SLICE_COLORS.length]}
                      stroke="#ffffff"
                      strokeWidth="2.5"
                    />
                    <text
                      x={emojiPos.x}
                      y={emojiPos.y}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fontSize="22"
                      transform={`rotate(${midAngle}, ${emojiPos.x}, ${emojiPos.y})`}
                    >
                      {prize.emoji}
                    </text>
                    <text
                      x={textPos.x}
                      y={textPos.y}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fontSize="10.5"
                      fontWeight="700"
                      fill="#831843"
                      transform={`rotate(${midAngle}, ${textPos.x}, ${textPos.y})`}
                    >
                      {prize.shortLabel || prize.label}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Center Bow Pin */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white border-2 border-coquette-400 shadow-md flex items-center justify-center text-lg z-10 select-none">
              🎀
            </div>
          </div>
        </div>
      </div>

      {/* Action Button or Winner Card */}
      {wonPrize ? (
        <div className="w-full bg-gradient-to-b from-coquette-50 to-white border-2 border-dashed border-coquette-300 rounded-2xl p-3.5 text-center space-y-1.5 shadow-sm">
          <div className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-coquette-600 text-white rounded-full text-[10px] font-bold uppercase tracking-wider">
            <CheckCircle2 className="w-3 h-3" />
            <span>¡Premio ganado!</span>
          </div>
          <p className="text-2xl leading-none pt-1">{wonPrize.emoji}</p>
          <h4 className="font-serif text-base font-bold text-coquette-900">
            {wonPrize.label}
          </h4>
          {wonPrize.description && (
            <p className="text-xs text-neutral-600 leading-relaxed">
              {wonPrize.description}
            </p>
          )}
        </div>
      ) : (
        <button
          type="button"
          onClick={handleSpin}
          disabled={isSpinning}
          className={`w-full py-3 px-4 rounded-xl font-semibold text-xs shadow-coquette transition-all flex items-center justify-center gap-2 ${
            isSpinning
              ? 'bg-coquette-200 text-coquette-600 cursor-wait'
              : 'bg-gradient-to-r from-coquette-400 to-coquette-500 text-white hover:from-coquette-500 hover:to-coquette-600 active:scale-95'
          }`}
        >
          <Sparkles className={`w-4 h-4 ${isSpinning ? 'animate-spin' : ''}`} />
          <span>{isSpinning ? 'Girando la ruleta... ✨' : buttonText || '¡Girar la Ruleta! 🎡'}</span>
        </button>
      )}
    </div>
  );
}
