import React, { createContext, useContext, useMemo, useCallback, useEffect } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage.js';
import { CARDS, CATEGORIES } from '../data/vocabulary.js';
import { translations } from '../i18n/translations.js';

const AppContext = createContext(null);

const DEFAULT_SETTINGS = {
  theme: 'light',            // 'light' | 'dark'
  language: 'en',            // 'en' | 'de'
  defaultSpeed: 0.75,        // 0.5 | 0.75
  showExample: true,
  showTranslation: true,
  shuffleDefault: false,
};

// Progress map keyed by card id -> { state, isFavorite, lastSeenAt, correctCount }
function buildDefaultProgress() {
  const map = {};
  for (const c of CARDS) {
    map[c.id] = {
      state: c.state || 'new',
      isFavorite: !!c.isFavorite,
      lastSeenAt: 0,
      correctCount: 0,
    };
  }
  return map;
}

export function AppProvider({ children }) {
  const [settings, setSettings] = useLocalStorage('wortschatz.settings.v1', DEFAULT_SETTINGS);
  const [progress, setProgress] = useLocalStorage('wortschatz.progress.v1', buildDefaultProgress);
  const [route, setRoute] = useLocalStorage('wortschatz.route.v1', { name: 'home', params: {} });

  // Apply theme to <html>
  useEffect(() => {
    const root = document.documentElement;
    if (settings.theme === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
  }, [settings.theme]);

  // Migration: older versions defaulted to 1x — coerce to 0.75 since 1x was removed
  useEffect(() => {
    if (settings.defaultSpeed === 1) {
      setSettings((s) => ({ ...s, defaultSpeed: 0.75 }));
    }
  }, [settings.defaultSpeed, setSettings]);

  // Ensure any newly added cards get default progress
  useEffect(() => {
    setProgress((prev) => {
      const next = { ...prev };
      let changed = false;
      for (const c of CARDS) {
        if (!next[c.id]) {
          next[c.id] = { state: 'new', isFavorite: false, lastSeenAt: 0, correctCount: 0 };
          changed = true;
        }
      }
      return changed ? next : prev;
    });
  }, [setProgress]);

  // Derived card list with live progress merged
  const cards = useMemo(() => {
    return CARDS.map((c) => ({
      ...c,
      state: progress[c.id]?.state ?? 'new',
      isFavorite: progress[c.id]?.isFavorite ?? false,
      lastSeenAt: progress[c.id]?.lastSeenAt ?? 0,
      correctCount: progress[c.id]?.correctCount ?? 0,
    }));
  }, [progress]);

  // Actions
  const markCorrect = useCallback((id) => {
    setProgress((p) => ({
      ...p,
      [id]: {
        ...(p[id] || { isFavorite: false }),
        state: 'correct',
        lastSeenAt: Date.now(),
        correctCount: (p[id]?.correctCount ?? 0) + 1,
      },
    }));
  }, [setProgress]);

  const markLearning = useCallback((id) => {
    setProgress((p) => ({
      ...p,
      [id]: {
        ...(p[id] || { isFavorite: false }),
        state: 'inProgress',
        lastSeenAt: Date.now(),
        correctCount: Math.max(0, (p[id]?.correctCount ?? 0) - 1),
      },
    }));
  }, [setProgress]);

  const skipCard = useCallback((id) => {
    setProgress((p) => ({
      ...p,
      [id]: {
        ...(p[id] || { state: 'new', isFavorite: false, correctCount: 0 }),
        lastSeenAt: Date.now(),
      },
    }));
  }, [setProgress]);

  const toggleFavorite = useCallback((id) => {
    setProgress((p) => ({
      ...p,
      [id]: {
        ...(p[id] || { state: 'new', correctCount: 0, lastSeenAt: 0 }),
        isFavorite: !(p[id]?.isFavorite ?? false),
      },
    }));
  }, [setProgress]);

  const resetProgress = useCallback(() => {
    setProgress(buildDefaultProgress());
  }, [setProgress]);

  const updateSetting = useCallback((key, value) => {
    setSettings((s) => ({ ...s, [key]: value }));
  }, [setSettings]);

  const navigate = useCallback((name, params = {}) => {
    setRoute({ name, params });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [setRoute]);

  // Simple "due" logic: cards not marked correct, OR correct cards older than 3 days (lightweight SRS)
  const THREE_DAYS = 3 * 24 * 60 * 60 * 1000;
  const isDue = useCallback((card) => {
    if (card.state !== 'correct') return true;
    return Date.now() - (card.lastSeenAt || 0) > THREE_DAYS;
  }, []);

  // Stats per category
  const categoryStats = useMemo(() => {
    const stats = {};
    for (const cat of CATEGORIES) stats[cat.id] = { total: 0, favorites: 0, inProgress: 0, correct: 0, due: 0, new: 0 };
    for (const card of cards) {
      const s = stats[card.category];
      if (!s) continue;
      s.total += 1;
      if (card.isFavorite) s.favorites += 1;
      if (card.state === 'inProgress') s.inProgress += 1;
      if (card.state === 'correct') s.correct += 1;
      if (card.state === 'new') s.new += 1;
      if (isDue(card)) s.due += 1;
    }
    return stats;
  }, [cards, isDue]);

  const value = {
    settings,
    updateSetting,
    route,
    navigate,
    cards,
    categories: CATEGORIES,
    categoryStats,
    markCorrect,
    markLearning,
    skipCard,
    toggleFavorite,
    resetProgress,
    isDue,
    t: (key) => {
      const parts = key.split('.');
      let v = translations[settings.language] || translations.en;
      for (const p of parts) {
        if (v && typeof v === 'object' && p in v) v = v[p];
        else return key;
      }
      return v;
    },
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
