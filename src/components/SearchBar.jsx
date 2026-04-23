import React from 'react';
import { Icon } from './Icons.jsx';
import { useApp } from '../contexts/AppContext.jsx';

export function SearchBar({ value, onChange, placeholder }) {
  const { t } = useApp();
  return (
    <div
      className="flex items-center gap-3 h-12 px-4 rounded-xl border transition-colors"
      style={{ borderColor: 'var(--border)', background: 'var(--bg-surface)' }}
    >
      <Icon.Search width={16} height={16} />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder || t('home.search')}
        className="flex-1 bg-transparent outline-none text-[15px] placeholder:text-ink-400"
        style={{ color: 'var(--ink-strong)' }}
      />
      {value && (
        <button
          onClick={() => onChange('')}
          className="text-xs small-caps hover:underline"
          style={{ color: 'var(--ink-muted)' }}
        >
          {t('home.searchClear')}
        </button>
      )}
    </div>
  );
}
