import React, { useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { 
  X, Heart, Sparkles, Check, CheckCircle2, Circle, 
  ExternalLink, Gift, Clock, Flame, Dumbbell, Play, Pause, Volume2
} from 'lucide-react';
import PrizeWheel from './PrizeWheel';
import ScratchCard from './ScratchCard';
import MysteryEnvelopes from './MysteryEnvelopes';
import MemoryTrap from './MemoryTrap';
import AnniversaryReveal from './AnniversaryReveal';
import MoodBooster from './MoodBooster';
import CoupleQuiz from './CoupleQuiz';

export default function DayModal({ dayData, onClose, onRedeemCoupon, isRedeemed }) {
  const [completedSteps, setCompletedSteps] = useState({});
  const [selectedOption, setSelectedOption] = useState(() => {
    try {
      return localStorage.getItem(`adviento_coquette_choice_${dayData.day}`) || null;
    } catch {
      return null;
    }
  });
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    // Launch celebratory confetti when modal opens
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.6 },
      colors: ['#ff85a1', '#ffd1dc', '#f75c82', '#fff0f5', '#d4af37']
    });
  }, [dayData.day]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);

    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }

    return () => {
      audio.pause();
    };
  }, [dayData.day, dayData.content?.audioUrl]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  const handleSeek = (e) => {
    const audio = audioRef.current;
    if (!audio || !duration) return;
    const newTime = Number(e.target.value);
    audio.currentTime = newTime;
    setCurrentTime(newTime);
  };

  const formatTime = (sec) => {
    if (!sec || isNaN(sec)) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  useEffect(() => {
    try {
      setSelectedOption(localStorage.getItem(`adviento_coquette_choice_${dayData.day}`) || null);
    } catch {
      setSelectedOption(null);
    }
  }, [dayData.day]);

  const handleSelectOption = (label) => {
    if (isRedeemed) return;
    setSelectedOption(label);
    try {
      localStorage.setItem(`adviento_coquette_choice_${dayData.day}`, label);
    } catch {}
  };

  if (!dayData) return null;

  const { type, content, title, day, badge } = dayData;

  const getYouTubeId = (url) => {
    if (!url) return null;
    const match = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
    return match ? match[1] : null;
  };

  const youtubeId = getYouTubeId(content?.youtubeUrl);

  const toggleChecklist = (idx) => {
    setCompletedSteps(prev => ({
      ...prev,
      [idx]: !prev[idx]
    }));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-fade-in">
      <div 
        className="relative w-full max-w-sm max-h-[90vh] overflow-y-auto bg-white rounded-3xl border-2 border-coquette-200 shadow-coquette-lg p-5 flex flex-col text-neutral-800 animate-scale-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-coquette-100/80 text-coquette-700 flex items-center justify-center hover:bg-coquette-200 transition-colors z-10"
          aria-label="Cerrar"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Top Ribbon & Day Tag */}
        <div className="flex flex-col items-center text-center mb-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-coquette-100 rounded-full text-coquette-700 text-xs font-semibold mb-1 shadow-sm">
            <span>🎀</span>
            <span>Día {day} de Diciembre</span>
            <span>•</span>
            <span className="text-coquette-600">{badge}</span>
          </div>
          <h2 className="font-serif text-xl font-bold text-coquette-900 mt-1 leading-snug">
            {title}
          </h2>
        </div>

        {/* Dynamic Content Based on Type */}
        <div className="my-2 flex-1">
          {/* TYPE: VIDEO */}
          {type === 'video' && (
            <div className="flex flex-col items-center">
              <div className="bg-white p-3 pb-5 rounded-lg shadow-md border border-neutral-200 w-full transform rotate-[-0.5deg] transition-transform hover:rotate-0">
                <div className="w-full overflow-hidden rounded bg-black relative">
                  <video
                    src={content.videoUrl}
                    controls
                    playsInline
                    preload="metadata"
                    className="w-full max-h-[55vh] object-contain mx-auto"
                  />
                  <div className="absolute top-2 left-2 bg-white/90 backdrop-blur-xs text-[10px] font-bold text-coquette-700 px-2 py-0.5 rounded-full shadow-xs pointer-events-none">
                    {content.videoTag || '🎥 Archivo Clasificado'}
                  </div>
                </div>
                <div className="mt-3 text-center">
                  <p className="font-cursive text-xl text-coquette-800 leading-tight">
                    {content.caption}
                  </p>
                  {content.polaroidDate && (
                    <p className="text-[10px] text-neutral-400 mt-1 font-mono uppercase">
                      {content.polaroidDate}
                    </p>
                  )}
                </div>
              </div>

              {content.note && (
                <div className="mt-4 p-3 bg-coquette-50/70 border border-coquette-100 rounded-2xl text-xs text-coquette-900 leading-relaxed text-center italic">
                  "{content.note}"
                </div>
              )}
            </div>
          )}

          {/* TYPE: PHOTO */}
          {type === 'photo' && (
            <div className="flex flex-col items-center">
              {/* Polaroid Frame */}
              <div className="bg-white p-3 pb-5 rounded-lg shadow-md border border-neutral-200 w-full transform rotate-[-1deg] transition-transform hover:rotate-0">
                <div className={`${content.imageAspect || 'aspect-[4/3]'} w-full overflow-hidden rounded bg-pink-100 relative`}>
                  <img
                    src={content.imageUrl}
                    alt={content.caption}
                    className={`w-full h-full object-cover ${content.imagePosition || 'object-center'}`}
                  />
                  <div className="absolute top-2 left-2 bg-white/90 backdrop-blur-xs text-[10px] font-bold text-coquette-700 px-2 py-0.5 rounded-full shadow-xs">
                    {content.imageTag || '💕 Nosotros'}
                  </div>
                </div>
                <div className="mt-3 text-center">
                  <p className="font-cursive text-xl text-coquette-800 leading-tight">
                    {content.caption}
                  </p>
                  <p className="text-[10px] text-neutral-400 mt-1 font-mono uppercase">
                    {content.polaroidDate}
                  </p>
                </div>
              </div>

              {content.note && (
                <div className="mt-4 p-3 bg-coquette-50/70 border border-coquette-100 rounded-2xl text-xs text-coquette-900 leading-relaxed text-center italic">
                  "{content.note}"
                </div>
              )}
            </div>
          )}

          {/* TYPE: COUPON */}
          {type === 'coupon' && (
            <div className="relative border-2 border-dashed border-coquette-300 rounded-2xl p-4 bg-gradient-to-b from-coquette-50/60 to-white overflow-hidden shadow-inner">
              <div className="text-center mb-3">
                <span className="text-xs uppercase font-mono tracking-widest text-coquette-500 font-bold">
                  ★ CUPÓN EXCLUSIVO ★
                </span>
                <h3 className="font-serif text-lg font-bold text-coquette-900 mt-1">
                  {content.subtitle}
                </h3>
                <p className="text-xs text-neutral-600 mt-2 leading-relaxed">
                  {content.description}
                </p>
              </div>

              {content.options && content.options.length > 0 && (
                <div className="my-3">
                  <p className="text-[11px] font-bold text-coquette-800 text-center mb-2 uppercase tracking-wide">
                    {content.optionsTitle || 'Elige tu opción:'}
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {content.options.map((opt) => {
                      const isSelected = selectedOption === opt.label;
                      return (
                        <button
                          key={opt.label}
                          type="button"
                          onClick={() => handleSelectOption(opt.label)}
                          disabled={isRedeemed}
                          className={`p-2.5 rounded-xl border-2 text-center transition-all flex flex-col items-center gap-1 ${
                            isSelected
                              ? 'border-coquette-500 bg-coquette-100/80 shadow-sm scale-[1.02]'
                              : 'border-coquette-200 bg-white/90 hover:border-coquette-300'
                          } ${isRedeemed && !isSelected ? 'opacity-50' : ''}`}
                        >
                          <span className="text-xl leading-none">{opt.emoji}</span>
                          <span className="text-xs font-bold text-coquette-900 leading-tight">
                            {opt.label}
                          </span>
                          {opt.subtitle && (
                            <span className="text-[10px] text-neutral-500 leading-tight">
                              {opt.subtitle}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="my-3 pt-3 border-t border-dashed border-coquette-200 text-[11px] text-neutral-500 whitespace-pre-line leading-relaxed bg-white/80 p-2.5 rounded-xl">
                {content.terms}
              </div>

              {/* Redeem Button / Stamp */}
              <div className="mt-4 text-center">
                {isRedeemed ? (
                  <div className="inline-flex items-center gap-1.5 px-4 py-2 bg-coquette-600 text-white rounded-full text-xs font-bold shadow-md transform rotate-[-2deg]">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>
                      {selectedOption
                        ? `¡CANJEADO: ${selectedOption.toUpperCase()}! 💖`
                        : '¡CANJEADO CON ÉXITO! 💖'}
                    </span>
                  </div>
                ) : (
                  <button
                    disabled={content.options?.length > 0 && !selectedOption}
                    onClick={() => {
                      onRedeemCoupon(day);
                      confetti({
                        particleCount: 60,
                        spread: 70,
                        origin: { y: 0.7 }
                      });
                    }}
                    className={`w-full py-2.5 px-4 font-semibold text-xs rounded-xl transition-all flex items-center justify-center gap-2 ${
                      content.options?.length > 0 && !selectedOption
                        ? 'bg-coquette-200 text-coquette-500 cursor-not-allowed'
                        : 'bg-gradient-to-r from-coquette-400 to-coquette-500 text-white shadow-coquette hover:from-coquette-500 hover:to-coquette-600 active:scale-95'
                    }`}
                  >
                    <span>
                      {content.options?.length > 0
                        ? selectedOption
                          ? `Canjear: ${selectedOption} 🎬`
                          : 'Elige una peli arriba 👆'
                        : content.buttonText || 'Canjear Cupón 🎀'}
                    </span>
                  </button>
                )}
              </div>
            </div>
          )}

          {/* TYPE: MISSION (Hybrid Athlete) */}
          {type === 'mission' && (
            <div className="space-y-3">
              <div className="p-3 bg-coquette-50 border border-coquette-200 rounded-2xl text-xs space-y-1.5">
                <div className="flex items-center justify-between font-semibold text-coquette-800">
                  <span className="flex items-center gap-1 text-coquette-600">
                    <Flame className="w-3.5 h-3.5 fill-coquette-500 text-coquette-500" />
                    Objetivo:
                  </span>
                  <span className="text-[10px] bg-white px-2 py-0.5 rounded-full border border-coquette-200 text-coquette-700">
                    {content.difficulty || 'Pareja Fit'}
                  </span>
                </div>
                <p className="text-neutral-700 leading-relaxed font-medium">
                  {content.objective || content.plan}
                </p>
                {content.penalty && (
                  <p className="text-coquette-700 text-[11px] pt-1">
                    <strong className="font-semibold">Penalización divertida:</strong> {content.penalty}
                  </p>
                )}
                {content.destination && (
                  <p className="text-neutral-600 text-[11px] pt-1">
                    <strong className="font-semibold">Destino:</strong> {content.destination}
                  </p>
                )}
              </div>

              {content.checklist && (
                <div className="bg-white border border-coquette-100 rounded-2xl p-3">
                  <p className="text-[11px] font-bold text-coquette-800 mb-2 uppercase tracking-wide">
                    Pasos de la misión:
                  </p>
                  <div className="space-y-2">
                    {content.checklist.map((item, idx) => (
                      <button
                        key={idx}
                        onClick={() => toggleChecklist(idx)}
                        className="w-full flex items-start gap-2 text-left text-xs p-1.5 rounded-lg hover:bg-coquette-50/50 transition-colors"
                      >
                        {completedSteps[idx] ? (
                          <CheckCircle2 className="w-4 h-4 text-coquette-500 shrink-0 mt-0.5" />
                        ) : (
                          <Circle className="w-4 h-4 text-coquette-300 shrink-0 mt-0.5" />
                        )}
                        <span className={`leading-tight ${completedSteps[idx] ? 'line-through text-neutral-400' : 'text-neutral-700'}`}>
                          {item}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TYPE: QUIZ (Couple Mini Quiz) */}
          {type === 'quiz' && (
            <div className="space-y-3">
              {content.subtitle && (
                <p className="text-xs text-neutral-600 text-center leading-relaxed px-1">
                  {content.subtitle}
                </p>
              )}
              <CoupleQuiz
                day={day}
                questions={content.questions || []}
                reward={content.reward || {}}
              />
            </div>
          )}

          {/* TYPE: MOOD_BOOSTER (Anti-Mala Llets Infinite Button) */}
          {type === 'mood_booster' && (
            <div className="space-y-3">
              {content.subtitle && (
                <p className="text-xs text-neutral-600 text-center leading-relaxed px-1">
                  {content.subtitle}
                </p>
              )}
              <MoodBooster
                messages={content.messages || []}
                buttonText={content.buttonText}
              />
            </div>
          )}

          {/* TYPE: ANNIVERSARY (Hold Heart to Reveal Special Photo & Phrase) */}
          {type === 'anniversary' && (
            <AnniversaryReveal day={day} content={content} />
          )}

          {/* TYPE: MEMORY_TRAP (Photo Quiz with Plot Twist) */}
          {type === 'memory_trap' && (
            <div className="space-y-3">
              {content.subtitle && (
                <p className="text-xs text-neutral-600 text-center leading-relaxed px-1">
                  {content.subtitle}
                </p>
              )}
              <MemoryTrap
                day={day}
                photos={content.photos || []}
                question={content.question}
                options={content.options || []}
                footerReward={content.footerReward}
              />
            </div>
          )}

          {/* TYPE: ENVELOPES (Pick 1 of 3 Mystery Envelopes) */}
          {type === 'envelopes' && (
            <div className="space-y-3">
              {content.subtitle && (
                <p className="text-xs text-neutral-600 text-center leading-relaxed px-1">
                  {content.subtitle}
                </p>
              )}
              <MysteryEnvelopes day={day} envelopes={content.envelopes || []} />
            </div>
          )}

          {/* TYPE: SCRATCH (Interactive Scratch Card) */}
          {type === 'scratch' && (
            <div className="space-y-3">
              {content.subtitle && (
                <p className="text-xs text-neutral-600 text-center leading-relaxed px-1">
                  {content.subtitle}
                </p>
              )}
              <ScratchCard day={day} reward={content.reward || {}} />
            </div>
          )}

          {/* TYPE: WHEEL (Interactive Prize Wheel) */}
          {type === 'wheel' && (
            <div className="space-y-3">
              {content.subtitle && (
                <p className="text-xs text-neutral-600 text-center leading-relaxed px-1">
                  {content.subtitle}
                </p>
              )}
              <PrizeWheel
                day={day}
                prizes={content.prizes || []}
                buttonText={content.buttonText}
              />
            </div>
          )}

          {/* TYPE: RECIPE */}
          {type === 'recipe' && (
            <div className="bg-amber-50/50 border border-coquette-200 rounded-2xl p-4 text-xs space-y-3">
              <div className="text-center border-b border-coquette-200/60 pb-2">
                <p className="font-semibold text-coquette-800 text-sm">{content.subtitle}</p>
                <p className="text-[10px] text-neutral-500 font-mono mt-0.5">⏱️ {content.prepTime}</p>
              </div>

              <div>
                <p className="font-bold text-coquette-900 text-[11px] mb-1.5 uppercase">Ingredientes:</p>
                <ul className="space-y-1 text-neutral-700 text-[11px]">
                  {content.ingredients.map((ing, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="text-coquette-500">•</span>
                      <span>{ing}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2 border-t border-coquette-200/60 text-neutral-600 text-[11px] leading-relaxed">
                <p>{content.instructions}</p>
                <p className="mt-2 text-coquette-700 font-medium italic">{content.coquetteTouch}</p>
              </div>
            </div>
          )}

          {/* TYPE: MUSIC */}
          {type === 'music' && (
            <div className="space-y-3">
              {content.imageUrl && (
                <div className="bg-white p-2.5 pb-4 rounded-xl shadow-md border border-neutral-200 w-full transform rotate-[-1deg] transition-transform hover:rotate-0">
                  <div className={`${content.imageAspect || 'aspect-square'} w-full overflow-hidden rounded-lg bg-pink-100 relative`}>
                    <img
                      src={content.imageUrl}
                      alt={content.imageCaption || content.songTitle}
                      className={`w-full h-full object-cover ${content.imagePosition || 'object-center'}`}
                    />
                    {content.imageTag && (
                      <div className="absolute top-2 left-2 bg-white/90 backdrop-blur-xs text-[10px] font-bold text-coquette-700 px-2 py-0.5 rounded-full shadow-xs">
                        {content.imageTag}
                      </div>
                    )}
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

              <div className="bg-gradient-to-br from-pink-50 to-purple-50 border border-coquette-200 rounded-2xl p-4 text-center space-y-2.5">
                {!content.imageUrl && (
                  <div className="w-12 h-12 mx-auto rounded-full bg-coquette-500 text-white flex items-center justify-center shadow-md animate-pulse-subtle">
                    <Sparkles className="w-6 h-6" />
                  </div>
                )}
                <div>
                  {content.artist && (
                    <p className="text-[10px] font-bold uppercase tracking-widest text-coquette-500 mb-0.5">
                      🎵 {content.artist}
                    </p>
                  )}
                  <h4 className="font-serif font-bold text-neutral-900 text-sm">
                    {content.songTitle}
                  </h4>
                  {content.dedication && (
                    <p className="text-xs text-neutral-600 mt-1.5 italic leading-relaxed">
                      "{content.dedication}"
                    </p>
                  )}
                </div>

                {content.audioUrl && (
                  <div className="pt-2">
                    <audio
                      ref={audioRef}
                      src={content.audioUrl}
                      onTimeUpdate={(e) => setCurrentTime(e.target.currentTime)}
                      onLoadedMetadata={(e) => setDuration(e.target.duration)}
                      onEnded={() => setIsPlaying(false)}
                      preload="auto"
                    />
                    <div className="bg-white/90 border border-coquette-200 rounded-2xl p-3 shadow-sm flex items-center gap-3">
                      <button
                        type="button"
                        onClick={togglePlay}
                        className="w-10 h-10 shrink-0 rounded-full bg-gradient-to-br from-coquette-400 to-coquette-500 text-white flex items-center justify-center shadow-md hover:from-coquette-500 hover:to-coquette-600 active:scale-95 transition-all"
                        aria-label={isPlaying ? 'Pausar canción' : 'Reproducir canción'}
                      >
                        {isPlaying ? (
                          <Pause className="w-4 h-4 fill-white" />
                        ) : (
                          <Play className="w-4 h-4 fill-white ml-0.5" />
                        )}
                      </button>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between text-[10px] font-mono text-coquette-600 mb-1">
                          <span className="inline-flex items-center gap-1 font-sans font-semibold text-coquette-700">
                            <Volume2 className="w-3 h-3 text-coquette-500" />
                            {isPlaying ? 'Sonando...' : 'Pulsa Play'}
                          </span>
                          <span>
                            {formatTime(currentTime)} / {formatTime(duration)}
                          </span>
                        </div>
                        <input
                          type="range"
                          min={0}
                          max={duration || 0}
                          step={0.1}
                          value={currentTime}
                          onChange={handleSeek}
                          className="w-full h-1.5 bg-coquette-100 rounded-full appearance-none cursor-pointer accent-coquette-500"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {youtubeId && !content.audioUrl && (
                  <div className="pt-1">
                    <div className="w-full aspect-video rounded-xl overflow-hidden shadow-sm border border-coquette-200 bg-black">
                      <iframe
                        src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0`}
                        title={content.songTitle || 'Canción'}
                        className="w-full h-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                  </div>
                )}

                {(content.youtubeUrl || content.spotifyUrl) && (
                  <div className="pt-1 flex flex-wrap items-center justify-center gap-2">
                    {content.youtubeUrl && (
                      <a
                        href={content.youtubeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/80 text-coquette-700 border border-coquette-200 text-[11px] font-semibold rounded-full hover:bg-coquette-100 transition-colors"
                      >
                        <span>Abrir en YouTube</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                    {content.spotifyUrl && (
                      <a
                        href={content.spotifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 bg-[#1DB954] text-white text-xs font-bold rounded-full shadow hover:bg-[#1aa34a] transition-colors"
                      >
                        <span>Abrir en Spotify</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TYPE: CLUE (Secret Physical Gift) */}
          {type === 'clue' && (
            <div className="bg-gradient-to-b from-rose-50 to-pink-50 border-2 border-coquette-300 rounded-2xl p-4 text-center space-y-3 shadow-inner">
              <div className="text-3xl animate-bounce">🎁</div>
              <h4 className="font-serif font-bold text-coquette-900 text-sm">
                ¡Misión de Búsqueda!
              </h4>
              <p className="text-xs text-coquette-800 italic bg-white/80 p-2.5 rounded-xl border border-coquette-200">
                "{content.riddle}"
              </p>
              <div className="text-[11px] text-neutral-600 text-left bg-white/70 p-2.5 rounded-xl space-y-1">
                <p><strong>Pista:</strong> {content.hint}</p>
                <p><strong>Tu recompensa:</strong> {content.reward}</p>
              </div>
              <p className="text-[10px] text-coquette-600 font-bold uppercase tracking-wider">
                {content.footer}
              </p>
            </div>
          )}

          {/* TYPE: LETTER */}
          {type === 'letter' && (
            <div className="paper-card border border-coquette-200 rounded-2xl p-4 shadow-sm space-y-3">
              <div className="border-b border-coquette-200/50 pb-2 text-center">
                <p className="font-cursive text-xl text-coquette-700">
                  {content.subtitle || 'Para mi persona favorita'}
                </p>
              </div>

              {content.imageUrl && (
                <div className="bg-white p-2 pb-3 rounded-xl shadow-sm border border-coquette-200/70 transform rotate-[-0.5deg]">
                  <div className="aspect-[4/5] w-full overflow-hidden rounded-lg bg-pink-50">
                    <img
                      src={content.imageUrl}
                      alt={content.imageCaption || title}
                      className={`w-full h-full object-cover ${content.imagePosition || 'object-center'}`}
                    />
                  </div>
                  {content.imageCaption && (
                    <p className="font-cursive text-base text-coquette-800 text-center mt-2 leading-tight">
                      {content.imageCaption}
                    </p>
                  )}
                </div>
              )}
              
              {content.text && (
                <div className="text-xs text-neutral-700 leading-relaxed whitespace-pre-line space-y-2">
                  {content.text}
                </div>
              )}

              {content.items && (
                <div className="space-y-1.5 text-xs text-neutral-700">
                  {content.items.map((item, i) => (
                    <p key={i} className="leading-relaxed bg-white/70 p-1.5 rounded-lg border border-coquette-100">
                      {item}
                    </p>
                  ))}
                </div>
              )}

              {content.quote && (
                <div className="pt-2 text-center text-xs font-serif italic text-coquette-800 font-semibold">
                  {content.quote}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Modal Bottom Action Button */}
        <div className="mt-4 pt-3 border-t border-coquette-100">
          <button
            onClick={onClose}
            className="w-full py-2.5 rounded-xl bg-coquette-100 text-coquette-800 font-semibold text-xs hover:bg-coquette-200 active:scale-98 transition-colors flex items-center justify-center gap-1.5"
          >
            <Heart className="w-3.5 h-3.5 fill-coquette-400 text-coquette-500" />
            <span>Guardar y Cerrar</span>
          </button>
        </div>
      </div>
    </div>
  );
}
