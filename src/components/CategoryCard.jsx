import React from 'react';
import { motion } from 'framer-motion';
import { Icon } from './Icons.jsx';
import { useApp } from '../contexts/AppContext.jsx';

const ACCENT_DOT = {
  amber: 'var(--accent)',
  sage: 'var(--sage)',
  rust: 'var(--rust)',
};

export function CategoryCard({ category, stats, onClick, index = 0 }) {
  const { settings, t } = useApp();
  const name = category.name[settings.language] || category.name.en;
  const desc = category.description[settings.language] || category.description.en;

  return (
    <motion.button
      onClick={onClick}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -3 }}
      className="group text-left w-full p-5 sm:p-6 rounded-2xl border transition-all relative overflow-hidden"
      style={{
        background: 'var(--bg-surface)',
        borderColor: 'var(--border)',
        boxShadow: 'var(--tw-shadow, 0 1px 2px rgba(20,18,14,0.04))',
      }}
    >
      {/* Accent corner */}
      <div
        className="absolute -top-8 -right-8 w-24 h-24 rounded-full opacity-60 blur-2xl transition-opacity group-hover:opacity-90"
        style={{ background: ACCENT_DOT[category.accent] || 'var(--accent)' }}
        aria-hidden
      />

      <div className="relative flex items-start justify-between gap-4 mb-4 sm:mb-5">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <span
              className="inline-block w-1.5 h-1.5 rounded-full"
              style={{ background: ACCENT_DOT[category.accent] || 'var(--accent)' }}
            />
            <span className="text-[11px] small-caps" style={{ color: 'var(--ink-soft)' }}>
              {category.level} · {stats.total} {t('home.cards')}
            </span>
          </div>
          <h3 className="font-display text-[20px] sm:text-[26px] leading-tight tracking-tight mb-1.5 flex items-center gap-2" style={{ color: 'var(--ink-strong)' }}>
            {category.emoji && <span className="text-[22px] sm:text-[26px]" aria-hidden>{category.emoji}</span>}
            <span className="min-w-0 truncate">{name}</span>
          </h3>
          <p className="text-[13px] sm:text-[13.5px] leading-snug" style={{ color: 'var(--ink-muted)' }}>
            {desc}
          </p>
        </div>
      </div>

      <div className="relative grid grid-cols-4 gap-2 pt-4 hairline">
        <StatCell icon={<Icon.Star width={13} height={13} />} value={stats.favorites} label={t('stats.favorites')} />
        <StatCell icon={<Icon.Book width={13} height={13} />} value={stats.inProgress} label={t('stats.inProgress')} />
        <StatCell icon={<Icon.Check width={13} height={13} />} value={stats.correct} label={t('stats.correct')} color="var(--sage)" />
        <StatCell icon={<Icon.Clock width={13} height={13} />} value={stats.due} label={t('stats.due')} color="var(--rust)" />
      </div>
    </motion.button>
  );
}

function StatCell({ icon, value, label, color }) {
  return (
    <div className="flex flex-col items-start gap-1">
      <div className="flex items-center gap-1.5" style={{ color: color || 'var(--ink-muted)' }}>
        {icon}
        <span className="text-[15px] font-medium tabular-nums" style={{ color: 'var(--ink-strong)' }}>
          {value}
        </span>
      </div>
      <span className="text-[10px] small-caps truncate w-full" style={{ color: 'var(--ink-soft)' }}>
        {label}
      </span>
    </div>
  );
}
