import React, { useRef, useState, useEffect, useCallback } from 'react';
import confetti from 'canvas-confetti';
import { Sparkles, CheckCircle2 } from 'lucide-react';

export default function ScratchCard({ day, reward }) {
  const storageKey = `adviento_coquette_scratch_${day}`;
  const canvasRef = useRef(null);
  const isDrawingRef = useRef(false);

  const [isRevealed, setIsRevealed] = useState(() => {
    try {
      return localStorage.getItem(storageKey) === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      setIsRevealed(localStorage.getItem(storageKey) === 'true');
    } catch {
      setIsRevealed(false);
    }
  }, [day, storageKey]);

  const drawOverlay = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || isRevealed) return;
    const ctx = canvas.getContext('2d');
    const { width, height } = canvas;

    // Coquette pink & gold metallic scratch layer
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, '#f9a8d4');
    grad.addColorStop(0.5, '#fbcfe8');
    grad.addColorStop(1, '#f472b6');

    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Subtle polka dots
    ctx.fillStyle = 'rgba(255, 255, 255, 0.28)';
    for (let x = 18; x < width; x += 28) {
      for (let y = 18; y < height; y += 28) {
        ctx.beginPath();
        ctx.arc(x, y, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Center prompt text
    ctx.fillStyle = '#831843';
    ctx.font = 'bold 15px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('✨ Rasca aquí con el dedo ✨', width / 2, height / 2 - 10);

    ctx.font = '12px sans-serif';
    ctx.fillStyle = '#9d174d';
    ctx.fillText('🎀 Tu premio te espera debajo 🎀', width / 2, height / 2 + 16);
  }, [isRevealed]);

  useEffect(() => {
    drawOverlay();
  }, [drawOverlay]);

  const triggerReveal = useCallback(() => {
    if (isRevealed) return;
    setIsRevealed(true);
    try {
      localStorage.setItem(storageKey, 'true');
    } catch {}
    confetti({
      particleCount: 80,
      spread: 75,
      origin: { y: 0.6 },
      colors: ['#ff85a1', '#ffd1dc', '#f75c82', '#fff0f5', '#d4af37']
    });
  }, [isRevealed, storageKey]);

  const checkScratchProgress = () => {
    const canvas = canvasRef.current;
    if (!canvas || isRevealed) return;
    const ctx = canvas.getContext('2d');
    const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let transparent = 0;
    const step = 16; // sample every 4th pixel for speed
    let total = 0;
    for (let i = 3; i < pixels.length; i += step) {
      total++;
      if (pixels[i] < 128) transparent++;
    }
    if (transparent / total >= 0.42) {
      triggerReveal();
    }
  };

  const scratchAt = (clientX, clientY) => {
    const canvas = canvasRef.current;
    if (!canvas || isRevealed) return;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const x = (clientX - rect.left) * scaleX;
    const y = (clientY - rect.top) * scaleY;

    const ctx = canvas.getContext('2d');
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.fill();
  };

  const handlePointerDown = (e) => {
    if (isRevealed) return;
    isDrawingRef.current = true;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    scratchAt(e.clientX, e.clientY);
  };

  const handlePointerMove = (e) => {
    if (!isDrawingRef.current || isRevealed) return;
    scratchAt(e.clientX, e.clientY);
  };

  const handlePointerUp = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    checkScratchProgress();
  };

  return (
    <div className="space-y-3">
      <div className="relative w-full min-h-[190px] rounded-2xl border-2 border-dashed border-coquette-300 bg-gradient-to-b from-coquette-50 to-white overflow-hidden shadow-inner flex flex-col items-center justify-center p-4 text-center select-none">
        {/* Underlying Prize */}
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-coquette-600 text-white rounded-full text-[10px] font-bold uppercase tracking-wider">
            <CheckCircle2 className="w-3 h-3" />
            <span>¡Premio Descubierto!</span>
          </div>
          <p className="text-3xl leading-none pt-1">{reward.emoji}</p>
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

        {/* Scratchable Canvas Overlay */}
        {!isRevealed && (
          <canvas
            ref={canvasRef}
            width={320}
            height={200}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="absolute inset-0 w-full h-full cursor-pointer touch-none"
          />
        )}
      </div>

      {!isRevealed && (
        <div className="flex items-center justify-center gap-1.5 text-[11px] text-coquette-600 font-medium">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Desliza el dedo por la tarjeta rosa para rascar</span>
        </div>
      )}
    </div>
  );
}
