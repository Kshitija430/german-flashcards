import React from 'react';
import { useApp } from './contexts/AppContext.jsx';
import { Header } from './components/Header.jsx';
import { CategoriesPage } from './pages/CategoriesPage.jsx';
import { PracticePage } from './pages/PracticePage.jsx';
import { SettingsPage } from './pages/SettingsPage.jsx';

export default function App() {
  const { route } = useApp();

  let page;
  if (route.name === 'practice' && route.params?.categoryId) {
    page = <PracticePage />;
  } else if (route.name === 'settings') {
    page = <SettingsPage />;
  } else {
    page = <CategoriesPage />;
  }

  return (
    <div className="relative min-h-screen">
      <Header />
      <main className="relative z-10">
        {page}
      </main>
      <footer className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 py-8 text-center">
        <p className="text-[10px] small-caps" style={{ color: 'var(--ink-soft)' }}>
          Wortschatz · Deutsch lernen · Based on Goethe-Zertifikat Wortlisten
        </p>
      </footer>
    </div>
  );
}
