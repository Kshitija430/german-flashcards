import React from 'react';
import { useApp } from '../contexts/AppContext.jsx';
import { Icon } from './Icons.jsx';

export function Header() {
  const { settings, updateSetting, route, navigate, t } = useApp();

  const toggleTheme = () => updateSetting('theme', settings.theme === 'dark' ? 'light' : 'dark');
  const toggleLang = () => updateSetting('language', settings.language === 'en' ? 'de' : 'en');

  return (
    <header className="sticky top-0 z-30 nav-fade backdrop-blur-[2px]">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 pt-5 pb-4 flex items-center justify-between gap-4">
        <button
          onClick={() => navigate('home')}
          className="group flex items-baseline gap-2 text-left"
          aria-label="Home"
        >
          <span className="font-display text-[22px] sm:text-[28px] leading-none tracking-tight" style={{ color: 'var(--ink-strong)' }}>
            Wortschatz
          </span>
          <span className="hidden sm:inline text-[11px] small-caps" style={{ color: 'var(--ink-soft)' }}>
            Deutsch · {t('tagline').split(' ').slice(0, 3).join(' ')}
          </span>
        </button>

        <nav className="flex items-center gap-1 sm:gap-2">
          <button
            onClick={toggleLang}
            className="h-9 px-3 text-xs small-caps rounded-full border transition-colors"
            style={{ borderColor: 'var(--border)', color: 'var(--ink-muted)' }}
            aria-label="Toggle language"
          >
            {settings.language === 'en' ? 'EN · DE' : 'DE · EN'}
          </button>
          <button
            onClick={toggleTheme}
            className="h-9 w-9 flex items-center justify-center rounded-full border transition-colors hover:bg-paper-100/50 dark:hover:bg-ink-800/60"
            style={{ borderColor: 'var(--border)', color: 'var(--ink-muted)' }}
            aria-label="Toggle theme"
          >
            {settings.theme === 'dark' ? <Icon.Sun /> : <Icon.Moon />}
          </button>
          <button
            onClick={() => navigate('settings')}
            className={`h-9 w-9 flex items-center justify-center rounded-full border transition-colors hover:bg-paper-100/50 dark:hover:bg-ink-800/60 ${route.name === 'settings' ? 'ring-1' : ''}`}
            style={{ borderColor: 'var(--border)', color: 'var(--ink-muted)' }}
            aria-label={t('nav.settings')}
          >
            <Icon.Settings />
          </button>
        </nav>
      </div>
    </header>
  );
}
