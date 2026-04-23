import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../contexts/AppContext.jsx';
import { Icon } from '../components/Icons.jsx';

export function SettingsPage() {
  const { settings, updateSetting, resetProgress, navigate, t } = useApp();
  const [resetMsg, setResetMsg] = useState('');

  const handleReset = () => {
    const confirmed = window.confirm(t('settings.resetConfirm'));
    if (!confirmed) return;
    resetProgress();
    setResetMsg(t('settings.resetDone'));
    setTimeout(() => setResetMsg(''), 2400);
  };

  return (
    <div className="max-w-2xl mx-auto px-5 sm:px-8 pb-24">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <button
          onClick={() => navigate('home')}
          className="mt-6 mb-2 flex items-center gap-1.5 text-[12px] small-caps transition-opacity hover:opacity-80"
          style={{ color: 'var(--ink-muted)' }}
        >
          <Icon.ArrowLeft width={14} height={14} />
          {t('practice.back')}
        </button>

        <h1 className="font-display text-[36px] sm:text-[56px] leading-[1.05] tracking-tight mb-8 sm:mb-10" style={{ color: 'var(--ink-strong)' }}>
          {t('settings.title')}
        </h1>

        <Section title={t('settings.appearance')}>
          <SegmentedRow
            label={t('settings.theme')}
            value={settings.theme}
            options={[
              { value: 'light', label: t('settings.light'), icon: <Icon.Sun width={13} height={13} /> },
              { value: 'dark', label: t('settings.dark'), icon: <Icon.Moon width={13} height={13} /> },
            ]}
            onChange={(v) => updateSetting('theme', v)}
          />
          <SegmentedRow
            label={t('settings.language')}
            value={settings.language}
            options={[
              { value: 'en', label: t('settings.english') },
              { value: 'de', label: t('settings.german') },
            ]}
            onChange={(v) => updateSetting('language', v)}
          />
        </Section>

        <Section title={t('settings.audio')}>
          <SegmentedRow
            label={t('settings.defaultSpeed')}
            value={settings.defaultSpeed}
            options={[
              { value: 0.5, label: '0.5×' },
              { value: 0.75, label: '0.75×' },
            ]}
            onChange={(v) => updateSetting('defaultSpeed', v)}
          />
        </Section>

        <Section title={t('settings.display')}>
          <ToggleRow
            label={t('settings.showExample')}
            value={settings.showExample}
            onChange={(v) => updateSetting('showExample', v)}
          />
          <ToggleRow
            label={t('settings.showTranslation')}
            value={settings.showTranslation}
            onChange={(v) => updateSetting('showTranslation', v)}
          />
        </Section>

        <Section title={t('settings.behavior')}>
          <ToggleRow
            label={t('settings.shuffleDefault')}
            value={settings.shuffleDefault}
            onChange={(v) => updateSetting('shuffleDefault', v)}
          />
        </Section>

        <Section title={t('settings.reset')}>
          <div className="flex items-center justify-between gap-4 py-3">
            <p className="text-[13px]" style={{ color: 'var(--ink-muted)' }}>
              {t('settings.resetConfirm')}
            </p>
            <button
              onClick={handleReset}
              className="h-9 px-4 rounded-full text-[12px] small-caps border transition-colors flex-shrink-0"
              style={{ borderColor: 'var(--rust)', color: 'var(--rust)' }}
            >
              {t('settings.reset')}
            </button>
          </div>
          {resetMsg && (
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-[12px] small-caps"
              style={{ color: 'var(--sage)' }}
            >
              ✓ {resetMsg}
            </motion.p>
          )}
        </Section>

        <Section title={t('settings.about')}>
          <p className="text-[13.5px] leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
            {t('settings.aboutText')}
          </p>
          <p className="mt-3 text-[11px] small-caps" style={{ color: 'var(--ink-soft)' }}>
            Wortschatz · v1.0 · Built with Vite + React
          </p>
        </Section>
      </motion.div>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <section className="mb-10">
      <h2 className="text-[11px] small-caps mb-3" style={{ color: 'var(--ink-soft)' }}>
        {title}
      </h2>
      <div
        className="rounded-2xl border p-5 sm:p-6"
        style={{ borderColor: 'var(--border)', background: 'var(--bg-surface)' }}
      >
        {children}
      </div>
    </section>
  );
}

function SegmentedRow({ label, value, options, onChange }) {
  return (
    <div className="flex items-center justify-between gap-4 py-2.5 first:pt-0 last:pb-0">
      <span className="text-[14px]" style={{ color: 'var(--ink-strong)' }}>{label}</span>
      <div
        className="inline-flex rounded-full p-1 border"
        style={{ borderColor: 'var(--border-strong)', background: 'var(--bg-body)' }}
      >
        {options.map((opt) => {
          const active = opt.value === value;
          return (
            <button
              key={String(opt.value)}
              onClick={() => onChange(opt.value)}
              className="h-8 px-3 rounded-full text-[12px] small-caps flex items-center gap-1.5 transition-all"
              style={{
                background: active ? 'var(--ink-strong)' : 'transparent',
                color: active ? 'var(--bg-body)' : 'var(--ink-muted)',
              }}
            >
              {opt.icon}
              {opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function ToggleRow({ label, value, onChange }) {
  return (
    <div className="flex items-center justify-between gap-4 py-2.5 first:pt-0 last:pb-0">
      <span className="text-[14px]" style={{ color: 'var(--ink-strong)' }}>{label}</span>
      <button
        onClick={() => onChange(!value)}
        className="relative h-7 w-12 rounded-full transition-colors"
        style={{
          background: value ? 'var(--accent)' : 'var(--border-strong)',
        }}
        aria-pressed={value}
      >
        <span
          className="absolute top-0.5 h-6 w-6 rounded-full bg-white transition-all shadow-sm"
          style={{ left: value ? 'calc(100% - 26px)' : '2px' }}
        />
      </button>
    </div>
  );
}
