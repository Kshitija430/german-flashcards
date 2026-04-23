import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, useMotionValue, useTransform, AnimatePresence } from 'framer-motion';
import { Icon } from './Icons.jsx';
import { useApp } from '../contexts/AppContext.jsx';

const ARTICLE_COLOR = {
  der: '#3E6FA8',    // masculine blue
  die: '#B0424A',    // feminine red
  das: '#6B8E5A',    // neuter green
};

export function Flashcard({ card, onCorrect, onLearning, onSkip, onAdvance }) {
  const { settings, toggleFavorite, t } = useApp();
  const [flipped, setFlipped] = useState(false);
  const [exitDir, setExitDir] = useState(null); // 'left' | 'right' | null
  const cardRef = useRef(null);

  // Reset flip state on card change
  useEffect(() => {
    setFlipped(false);
    setExitDir(null);
  }, [card?.id]);

  const x = useMotionValue(0);
  const rotate = useTransform(x, [-300, 300], [-15, 15]);
  const correctOpacity = useTransform(x, [0, 140], [0, 1]);
  const learningOpacity = useTransform(x, [-140, 0], [1, 0]);

  const handleFlip = useCallback(() => setFlipped((f) => !f), []);

  const handleCorrect = useCallback(() => {
    setExitDir('right');
    onCorrect?.(card.id);
    setTimeout(() => onAdvance?.(), 260);
  }, [card?.id, onCorrect, onAdvance]);

  const handleLearning = useCallback(() => {
    setExitDir('left');
    onLearning?.(card.id);
    setTimeout(() => onAdvance?.(), 260);
  }, [card?.id, onLearning, onAdvance]);

  const handleSkip = useCallback(() => {
    onSkip?.(card.id);
    onAdvance?.();
  }, [card?.id, onSkip, onAdvance]);

  // Keyboard shortcuts
  useEffect(() => {
    const onKey = (e) => {
      // Don't trap if user is typing somewhere
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === 'ArrowRight') { e.preventDefault(); handleCorrect(); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); handleLearning(); }
      else if (e.key === ' ' || e.key === 'Spacebar') { e.preventDefault(); handleFlip(); }
      else if (e.key === 's' || e.key === 'S') { handleSkip(); }
      else if (e.key === 'f' || e.key === 'F') { toggleFavorite(card.id); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [handleCorrect, handleLearning, handleFlip, handleSkip, toggleFavorite, card?.id]);

  const handleDragEnd = (_, info) => {
    const offset = info.offset.x;
    const velocity = info.velocity.x;
    if (offset > 120 || velocity > 600) {
      handleCorrect();
    } else if (offset < -120 || velocity < -600) {
      handleLearning();
    } else {
      // snap back — framer motion will handle via drag constraints
      x.set(0);
    }
  };

  // Web Speech TTS
  const speak = (rate) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(card.german);
      utter.lang = 'de-DE';
      utter.rate = rate;
      // Pick a German voice if available
      const voices = window.speechSynthesis.getVoices();
      const deVoice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('de'));
      if (deVoice) utter.voice = deVoice;
      window.speechSynthesis.speak(utter);
    } catch (e) {
      // ignore
    }
  };

  if (!card) return null;

  const articleColor = ARTICLE_COLOR[card.gender] || 'var(--ink-strong)';

  const exitVariants = {
    right: { x: 600, rotate: 20, opacity: 0, transition: { duration: 0.35, ease: [0.4, 0, 0.2, 1] } },
    left: { x: -600, rotate: -20, opacity: 0, transition: { duration: 0.35, ease: [0.4, 0, 0.2, 1] } },
  };

  return (
    <div className="w-full max-w-xl mx-auto">
      <AnimatePresence mode="wait">
        <motion.div
          key={card.id}
          ref={cardRef}
          drag="x"
          dragElastic={0.2}
          dragConstraints={{ left: 0, right: 0 }}
          onDragEnd={handleDragEnd}
          style={{ x, rotate }}
          initial={{ opacity: 0, y: 14, scale: 0.98 }}
          animate={exitDir ? exitVariants[exitDir] : { opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="relative perspective touch-none no-select"
        >
          {/* Swipe indicators */}
          <motion.div
            style={{ opacity: correctOpacity }}
            className="pointer-events-none absolute top-6 right-6 z-20 px-3 py-1.5 rounded-full text-xs small-caps flex items-center gap-1.5"
          >
            <span
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full"
              style={{ background: 'rgba(107, 142, 90, 0.15)', color: 'var(--sage)', border: '1px solid var(--sage)' }}
            >
              <Icon.Check width={12} height={12} /> {t('practice.correct')}
            </span>
          </motion.div>
          <motion.div
            style={{ opacity: learningOpacity }}
            className="pointer-events-none absolute top-6 left-6 z-20 px-3 py-1.5 rounded-full text-xs small-caps flex items-center gap-1.5"
          >
            <span
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full"
              style={{ background: 'rgba(194, 90, 60, 0.15)', color: 'var(--rust)', border: '1px solid var(--rust)' }}
            >
              <Icon.X width={12} height={12} /> {t('practice.learning')}
            </span>
          </motion.div>

          {/* Flip wrapper */}
          <div
            className={`card-3d relative w-full aspect-[5/7] sm:aspect-[4/5] rounded-[24px] ${flipped ? 'card-flipped' : ''}`}
            onClick={(e) => {
              // Only flip when NOT dragging (framer handles via dragElastic; x motion value is ~0 when at rest)
              if (Math.abs(x.get()) < 6) handleFlip();
            }}
          >
            {/* FRONT */}
            <div
              className="card-face rounded-[24px] p-5 sm:p-10 flex flex-col cursor-pointer"
              style={{
                background: 'var(--bg-elevated)',
                border: '1px solid var(--border)',
                boxShadow: '0 1px 2px rgba(20,18,14,0.04), 0 14px 40px -10px rgba(20,18,14,0.14)',
              }}
            >
              <div className="flex items-start justify-between">
                <span className="text-[11px] small-caps" style={{ color: 'var(--ink-soft)' }}>
                  English
                </span>
                <FavoriteButton card={card} onToggle={() => toggleFavorite(card.id)} />
              </div>

              <div className="flex-1 flex flex-col items-center justify-center text-center px-2">
                <div
                  className="font-display text-[30px] sm:text-[52px] leading-[1.1] tracking-tight"
                  style={{ color: 'var(--ink-strong)' }}
                >
                  {card.english}
                </div>
              </div>

              <div className="flex items-center justify-between text-[10px] sm:text-[11px] small-caps" style={{ color: 'var(--ink-soft)' }}>
                <span>Tap to flip</span>
                <Icon.Flip width={14} height={14} />
              </div>
            </div>

            {/* BACK */}
            <div
              className="card-face card-face-back rounded-[24px] p-5 sm:p-10 flex flex-col cursor-pointer"
              style={{
                background: 'var(--bg-elevated)',
                border: '1px solid var(--border)',
                boxShadow: '0 1px 2px rgba(20,18,14,0.04), 0 14px 40px -10px rgba(20,18,14,0.14)',
              }}
            >
              <div className="flex items-start justify-between">
                <span className="text-[11px] small-caps" style={{ color: 'var(--ink-soft)' }}>
                  Deutsch
                </span>
                <FavoriteButton card={card} onToggle={() => toggleFavorite(card.id)} />
              </div>

              <div className="flex-1 flex flex-col items-center justify-center text-center px-1">
                <div className="font-display text-[26px] sm:text-[44px] leading-[1.1] tracking-tight" style={{ color: 'var(--ink-strong)' }}>
                  {card.gender && (
                    <span style={{ color: articleColor, marginRight: '0.3em', fontWeight: 600 }}>
                      {card.gender}
                    </span>
                  )}
                  {card.german}
                </div>

                {card.plural && card.plural !== '—' && (
                  <div className="mt-2 text-[13px]" style={{ color: 'var(--ink-muted)' }}>
                    pl. <span className="font-medium">{card.plural}</span>
                  </div>
                )}
                {card.plural === '—' && (
                  <div className="mt-2 text-[11px] small-caps" style={{ color: 'var(--ink-soft)' }}>
                    nur Singular
                  </div>
                )}

                {settings.showExample && card.example && (
                  <div className="mt-6 max-w-md">
                    <div className="text-[10px] small-caps mb-1.5" style={{ color: 'var(--ink-soft)' }}>
                      {t('practice.example')}
                    </div>
                    <p className="text-[14px] sm:text-[15px] leading-relaxed" style={{ color: 'var(--ink-strong)' }}>
                      “{card.example}”
                    </p>
                    {settings.showTranslation && card.translation && (
                      <p className="mt-1.5 text-[13px] leading-snug" style={{ color: 'var(--ink-muted)' }}>
                        {card.translation}
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* Audio speed buttons — stop propagation so card doesn't flip */}
              <div
                className="flex items-center justify-center gap-2 pt-3"
                onClick={(e) => e.stopPropagation()}
              >
                <span style={{ color: 'var(--ink-soft)' }} className="mr-1">
                  <Icon.Volume width={14} height={14} />
                </span>
                {[
                  { label: t('practice.playSlow'), rate: 0.5 },
                  { label: t('practice.playMedium'), rate: 0.75 },
                ].map(({ label, rate }) => (
                  <button
                    key={rate}
                    onClick={(e) => { e.stopPropagation(); speak(rate); }}
                    className="text-[11px] small-caps px-2.5 py-1 rounded-full border transition-colors hover:bg-paper-100/60 dark:hover:bg-ink-800/60"
                    style={{
                      borderColor: 'var(--border-strong)',
                      color: rate === settings.defaultSpeed ? 'var(--accent)' : 'var(--ink-muted)',
                    }}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function FavoriteButton({ card, onToggle }) {
  return (
    <button
      onClick={(e) => { e.stopPropagation(); onToggle(); }}
      className="h-8 w-8 flex items-center justify-center rounded-full transition-all hover:scale-110"
      style={{ color: card.isFavorite ? 'var(--accent)' : 'var(--ink-soft)' }}
      aria-label="Favorite"
    >
      <Icon.Star filled={card.isFavorite} width={18} height={18} />
    </button>
  );
}
