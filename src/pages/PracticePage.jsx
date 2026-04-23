import React, { useMemo, useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../contexts/AppContext.jsx';
import { Flashcard } from '../components/Flashcard.jsx';
import { Icon } from '../components/Icons.jsx';

function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function PracticePage() {
  const { route, navigate, cards, categories, settings, markCorrect, markLearning, skipCard, t } = useApp();
  const categoryId = route.params?.categoryId;
  const category = categories.find((c) => c.id === categoryId);

  const baseDeck = useMemo(
    () => cards.filter((c) => c.category === categoryId),
    [cards, categoryId]
  );

  // Fix the order for the session (so marking correct/learning doesn't re-sort mid-session)
  const [order, setOrder] = useState(() =>
    settings.shuffleDefault ? shuffleArray(baseDeck).map((c) => c.id) : baseDeck.map((c) => c.id)
  );
  const [index, setIndex] = useState(0);

  // If the deck size changed (e.g. new category loaded), reset order
  useEffect(() => {
    setOrder(settings.shuffleDefault ? shuffleArray(baseDeck).map((c) => c.id) : baseDeck.map((c) => c.id));
    setIndex(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [categoryId]);

  const currentCard = useMemo(() => {
    const id = order[index];
    return cards.find((c) => c.id === id);
  }, [cards, order, index]);

  const total = order.length;
  const finished = index >= total;

  const advance = useCallback(() => setIndex((i) => i + 1), []);
  const prev = useCallback(() => setIndex((i) => Math.max(0, i - 1)), []);

  const reshuffle = useCallback(() => {
    setOrder(shuffleArray(baseDeck).map((c) => c.id));
    setIndex(0);
  }, [baseDeck]);

  if (!category) {
    return (
      <div className="max-w-2xl mx-auto px-5 sm:px-8 py-16 text-center">
        <p style={{ color: 'var(--ink-muted)' }}>Category not found.</p>
        <button onClick={() => navigate('home')} className="mt-4 text-[12px] small-caps underline" style={{ color: 'var(--accent)' }}>
          {t('practice.backToCategories')}
        </button>
      </div>
    );
  }

  const catName = category.name[settings.language] || category.name.en;

  return (
    <div className="max-w-3xl mx-auto px-5 sm:px-8 pb-24">
      {/* Top bar */}
      <div className="flex items-center justify-between pt-6 pb-8">
        <button
          onClick={() => navigate('home')}
          className="flex items-center gap-1.5 text-[12px] small-caps transition-colors hover:opacity-80"
          style={{ color: 'var(--ink-muted)' }}
        >
          <Icon.ArrowLeft width={14} height={14} />
          {t('practice.back')}
        </button>

        <div className="text-center flex-1 mx-4 min-w-0">
          <div className="text-[11px] small-caps truncate" style={{ color: 'var(--ink-soft)' }}>
            {category.level} · {catName}
          </div>
          <div className="text-[13px] tabular-nums mt-0.5" style={{ color: 'var(--ink-strong)' }}>
            {Math.min(index + 1, total)} / {total}
          </div>
        </div>

        <button
          onClick={reshuffle}
          className="flex items-center gap-1.5 text-[12px] small-caps transition-colors hover:opacity-80"
          style={{ color: 'var(--ink-muted)' }}
          aria-label={t('practice.shuffle')}
        >
          <Icon.Shuffle width={14} height={14} />
          <span className="hidden sm:inline">{t('practice.shuffle')}</span>
        </button>
      </div>

      {/* Progress bar */}
      <div className="relative h-[3px] w-full rounded-full mb-10 overflow-hidden" style={{ background: 'var(--border)' }}>
        <motion.div
          className="absolute left-0 top-0 h-full rounded-full"
          style={{ background: 'var(--accent)' }}
          animate={{ width: `${(Math.min(index, total) / Math.max(total, 1)) * 100}%` }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>

      <AnimatePresence mode="wait">
        {finished ? (
          <motion.div
            key="finished"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="text-center py-10 sm:py-16"
          >
            <div className="text-[12px] small-caps mb-4" style={{ color: 'var(--ink-soft)' }}>
              ✓ {t('practice.finished')}
            </div>
            <h2 className="font-display text-[32px] sm:text-[56px] leading-[1.05] tracking-tight mb-3" style={{ color: 'var(--ink-strong)' }}>
              Sehr gut.
            </h2>
            <p className="max-w-md mx-auto text-[15px]" style={{ color: 'var(--ink-muted)' }}>
              {t('practice.finishedHint')}
            </p>
            <div className="mt-8 flex items-center justify-center gap-3">
              <button
                onClick={reshuffle}
                className="h-11 px-5 rounded-full text-[13px] small-caps flex items-center gap-2 transition-all"
                style={{ background: 'var(--ink-strong)', color: 'var(--bg-body)' }}
              >
                <Icon.Shuffle width={14} height={14} />
                {t('practice.reshuffle')}
              </button>
              <button
                onClick={() => navigate('home')}
                className="h-11 px-5 rounded-full text-[13px] small-caps border transition-all"
                style={{ borderColor: 'var(--border-strong)', color: 'var(--ink-muted)' }}
              >
                {t('practice.backToCategories')}
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key={currentCard?.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center"
          >
            {currentCard && (
              <Flashcard
                card={currentCard}
                onCorrect={markCorrect}
                onLearning={markLearning}
                onSkip={skipCard}
                onAdvance={advance}
              />
            )}

            {/* Action row */}
            <div className="mt-8 w-full max-w-xl flex items-center justify-between gap-3">
              <ActionButton
                onClick={() => { markLearning(currentCard.id); advance(); }}
                variant="learning"
                label={t('practice.learning')}
                icon={<Icon.X width={16} height={16} />}
                shortcut="←"
              />
              <ActionButton
                onClick={() => { skipCard(currentCard.id); advance(); }}
                variant="neutral"
                label={t('practice.skip')}
                icon={<Icon.SkipForward width={16} height={16} />}
                shortcut="S"
              />
              <ActionButton
                onClick={() => { markCorrect(currentCard.id); advance(); }}
                variant="correct"
                label={t('practice.correct')}
                icon={<Icon.Check width={16} height={16} />}
                shortcut="→"
              />
            </div>

            {/* Prev/Next tiny row */}
            <div className="mt-5 flex items-center gap-4 sm:gap-6 text-[11px] small-caps" style={{ color: 'var(--ink-soft)' }}>
              <button
                onClick={prev}
                disabled={index === 0}
                className="flex items-center gap-1.5 transition-opacity disabled:opacity-30 hover:opacity-80"
              >
                <Icon.ArrowLeft width={12} height={12} /> {t('practice.prev')}
              </button>
              <span className="opacity-50 hidden sm:inline">space · flip</span>
              <button
                onClick={advance}
                className="flex items-center gap-1.5 transition-opacity hover:opacity-80"
              >
                {t('practice.next')} <Icon.ArrowRight width={12} height={12} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ActionButton({ onClick, label, icon, variant, shortcut }) {
  const styles = {
    correct: {
      background: 'var(--sage)',
      color: '#fff',
    },
    learning: {
      background: 'transparent',
      color: 'var(--rust)',
      border: '1px solid var(--rust)',
    },
    neutral: {
      background: 'transparent',
      color: 'var(--ink-muted)',
      border: '1px solid var(--border-strong)',
    },
  };
  return (
    <button
      onClick={onClick}
      className="flex-1 h-12 rounded-full text-[12px] sm:text-[13px] small-caps flex items-center justify-center gap-1.5 sm:gap-2 transition-all hover:scale-[1.02] active:scale-[0.98] px-2"
      style={styles[variant]}
    >
      {icon}
      <span className="truncate">{label}</span>
      {shortcut && (
        <span className="hidden sm:inline opacity-60 text-[10px] ml-1">{shortcut}</span>
      )}
    </button>
  );
}
