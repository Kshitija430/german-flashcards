import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../contexts/AppContext.jsx';
import { CategoryCard } from '../components/CategoryCard.jsx';
import { SearchBar } from '../components/SearchBar.jsx';
import { Icon } from '../components/Icons.jsx';

export function CategoriesPage() {
  const { categories, categoryStats, cards, navigate, t, settings } = useApp();
  const [query, setQuery] = useState('');

  const normalized = query.trim().toLowerCase();

  const searchResults = useMemo(() => {
    if (!normalized) return null;
    return cards.filter((c) => {
      return (
        c.english.toLowerCase().includes(normalized) ||
        c.german.toLowerCase().includes(normalized) ||
        (c.translation && c.translation.toLowerCase().includes(normalized))
      );
    });
  }, [normalized, cards]);

  return (
    <div className="max-w-5xl mx-auto px-5 sm:px-8 pb-24">
      {/* Hero */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="pt-8 sm:pt-14 pb-10 sm:pb-14"
      >
        <div className="text-[11px] small-caps mb-4" style={{ color: 'var(--ink-soft)' }}>
          {t('appName')} · {t('nav.categories')}
        </div>
        <h1 className="font-display text-[36px] sm:text-[64px] leading-[1.05] tracking-tight mb-3" style={{ color: 'var(--ink-strong)' }}>
          {t('home.greeting')}
        </h1>
        <p className="text-[15px] sm:text-[17px] max-w-xl" style={{ color: 'var(--ink-muted)' }}>
          {t('home.intro')}
        </p>

        <div className="mt-8 max-w-xl">
          <SearchBar value={query} onChange={setQuery} />
        </div>
      </motion.section>

      {/* Results or Categories */}
      {searchResults ? (
        <SearchResults results={searchResults} onOpen={(categoryId) => navigate('practice', { categoryId })} />
      ) : (
        <section>
          <div className="flex items-baseline justify-between mb-5">
            <div className="flex items-center gap-2">
              <Icon.Grid width={14} height={14} />
              <h2 className="text-[12px] small-caps" style={{ color: 'var(--ink-muted)' }}>
                {t('nav.categories')}
              </h2>
            </div>
            <span className="text-[11px] small-caps" style={{ color: 'var(--ink-soft)' }}>
              {categories.length} · {cards.length} {t('home.cards')}
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {categories.map((cat, i) => (
              <CategoryCard
                key={cat.id}
                category={cat}
                stats={categoryStats[cat.id]}
                index={i}
                onClick={() => navigate('practice', { categoryId: cat.id })}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function SearchResults({ results, onOpen }) {
  const { t, settings, categories } = useApp();
  if (results.length === 0) {
    return (
      <div className="text-center py-16 font-display text-[20px] sm:text-[22px]" style={{ color: 'var(--ink-muted)' }}>
        {t('home.noResults')}
      </div>
    );
  }
  return (
    <section>
      <h2 className="text-[12px] small-caps mb-4" style={{ color: 'var(--ink-muted)' }}>
        {t('home.searchResultsTitle')} · {results.length}
      </h2>
      <ul className="divide-y rounded-xl border overflow-hidden" style={{ borderColor: 'var(--border)', background: 'var(--bg-surface)' }}>
        {results.slice(0, 80).map((c) => {
          const cat = categories.find((x) => x.id === c.category);
          const catName = cat ? (cat.name[settings.language] || cat.name.en) : c.category;
          return (
            <li key={c.id}>
              <button
                onClick={() => onOpen(c.category)}
                className="w-full flex items-baseline justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-paper-100/50 dark:hover:bg-ink-800/40"
                style={{ borderColor: 'var(--border)' }}
              >
                <div className="min-w-0">
                  <div className="font-display text-[18px] sm:text-[20px] leading-tight" style={{ color: 'var(--ink-strong)' }}>
                    {c.gender && <span className="mr-1 font-medium" style={{ color: 'var(--ink-muted)' }}>{c.gender}</span>}
                    {c.german}
                  </div>
                  <div className="text-[13px] truncate" style={{ color: 'var(--ink-muted)' }}>
                    {c.english}
                  </div>
                </div>
                <span className="text-[10px] small-caps shrink-0" style={{ color: 'var(--ink-soft)' }}>
                  {catName}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
