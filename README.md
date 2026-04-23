# Wortschatz — German Vocabulary Flashcards

A refined, production-grade flashcard app for learning German. Vocabulary curated from **Goethe-Zertifikat A2 / B1 Wortlisten**, **Aspekte Neu B2**, and current-affairs news lists (politics, weather, finance, law).

![level](https://img.shields.io/badge/level-A2--B2-C58A2E) ![cards](https://img.shields.io/badge/cards-162-6B8E5A) ![categories](https://img.shields.io/badge/categories-8-C25A3C)

## Features

- **3D flip flashcards** with smooth rotation on tap / spacebar
- **Swipe gestures** — swipe right = correct, swipe left = still learning (mobile + desktop drag)
- **Keyboard shortcuts** — `→` correct, `←` still learning, `Space` flip, `S` skip, `F` favorite
- **Audio pronunciation** via Web Speech API at 0.5× / 0.75× / 1× speeds (uses the browser's German voice)
- **Favorites** system with star toggle per card
- **Progress tracking** — `new` / `in progress` / `correct` states persisted in localStorage
- **Lightweight spaced repetition** — correct cards become "due" again after 3 days
- **Global search** across English + German, in real time
- **i18n** — full interface in English or Deutsch, toggle from the header
- **Light / Dark mode** with a warm, editorial palette (paper cream ↔ deep ink)
- **Settings page** — theme, language, default speed, card display toggles, shuffle default, reset progress
- **Responsive** mobile-first layout
- **Zero backend** — all data lives in localStorage, fully client-side

## Tech stack

- **Vite 5** + **React 18** (JSX, no TypeScript — zero build surprises)
- **Tailwind CSS 3** with a custom design token system (`paper`, `ink`, `amber`, `sage`, `rust`)
- **Framer Motion** for 3D flip, swipe physics, page transitions
- **Google Fonts** — *Instrument Serif* (display) + *Geist* (UI)
- **Web Speech API** for audio — no audio files needed

## Project structure

```
german-flashcards/
├─ index.html
├─ package.json
├─ vite.config.js
├─ tailwind.config.js
├─ postcss.config.js
├─ vercel.json                 # SPA rewrite rule
├─ public/favicon.svg
└─ src/
   ├─ main.jsx
   ├─ App.jsx                  # route switch
   ├─ index.css                # theme tokens, paper texture, card-3d classes
   ├─ contexts/AppContext.jsx  # global state + localStorage persistence
   ├─ hooks/useLocalStorage.js
   ├─ i18n/translations.js     # EN + DE strings
   ├─ data/vocabulary.js       # 162 cards across 8 categories
   ├─ components/
   │  ├─ Header.jsx
   │  ├─ SearchBar.jsx
   │  ├─ CategoryCard.jsx
   │  ├─ Flashcard.jsx         # the 3D-flip + swipe centerpiece
   │  └─ Icons.jsx             # inline SVG icon set
   └─ pages/
      ├─ CategoriesPage.jsx
      ├─ PracticePage.jsx
      └─ SettingsPage.jsx
```

## Card data schema

Each card conforms to:

```js
{
  id: "a2-essentials-003",
  category: "a2-essentials",
  english: "the house",
  german: "Haus",
  gender: "das",         // 'der' | 'die' | 'das' | '' (for non-nouns)
  plural: "Häuser",      // or '—' for Singular-only; '' for non-nouns
  example: "Das Haus hat einen großen Garten.",
  translation: "The house has a big garden.",
  state: "new",          // 'new' | 'inProgress' | 'correct'
  isFavorite: false,
}
```

To add more cards, just append to the `RAW` array in `src/data/vocabulary.js`.

---

## Run locally

**Prerequisites:** [Node.js](https://nodejs.org) 18 or newer.

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev

# 3. Open the URL it prints (usually http://localhost:5173)
```

Production build preview:

```bash
npm run build
npm run preview
```

---

## Deploy to GitHub + Vercel (step-by-step)

### Part 1 — Push to GitHub

**1. Create a GitHub account** if you don't have one → [github.com/signup](https://github.com/signup).

**2. Create a new empty repository:**
   - Go to [github.com/new](https://github.com/new)
   - Name it `german-flashcards` (or anything you like)
   - Leave it **empty** — don't tick "Add a README", don't add a `.gitignore`, don't pick a license (you already have those)
   - Click **Create repository**

**3. Initialise git and push from your terminal.** Replace `YOUR-USERNAME` with your actual GitHub username:

```bash
# from inside the german-flashcards folder
git init
git add .
git commit -m "Initial commit — Wortschatz flashcard app"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/german-flashcards.git
git push -u origin main
```

If git asks for credentials, use a [personal access token](https://github.com/settings/tokens) as the password (GitHub no longer accepts account passwords via HTTPS). Or, easier: install [GitHub CLI](https://cli.github.com/) and run `gh auth login` first.

### Part 2 — Deploy to Vercel

**1. Create a Vercel account** (free) at [vercel.com/signup](https://vercel.com/signup). Sign up with your GitHub account — this auto-connects both services.

**2. Import the project:**
   - From your Vercel dashboard, click **Add New… → Project**
   - Find `german-flashcards` in the "Import Git Repository" list
   - Click **Import**

**3. Configure (everything auto-detects — you probably don't need to change anything):**

   | Field | Value |
   |---|---|
   | Framework Preset | **Vite** (auto-detected) |
   | Root Directory | `./` (default) |
   | Build Command | `npm run build` (default) |
   | Output Directory | `dist` (default) |
   | Install Command | `npm install` (default) |
   | Environment Variables | *none required* |

**4. Click **Deploy**.** First build takes ~30–60 seconds. When it finishes you'll get a live URL like `german-flashcards-yourname.vercel.app`.

**5. Done.** Every future `git push` to `main` auto-redeploys. Pull requests get preview URLs for free.

#### About `vercel.json`

The included `vercel.json`:

```json
{ "rewrites": [ { "source": "/(.*)", "destination": "/" } ] }
```

This is a SPA rewrite rule so any deep URL always serves `index.html` (React handles routing client-side). Without it, a direct visit to a non-root path would 404.

---

## Custom domain (optional)

In Vercel → your project → **Settings → Domains** → add the domain you own. Vercel gives you DNS records to paste into your registrar. TLS is automatic.

---

## Customising

**Change the color palette:** edit the CSS variables at the top of `src/index.css` (both `:root` and `.dark`).

**Change fonts:** swap the Google Fonts `<link>` in `index.html` and update `fontFamily` in `tailwind.config.js`.

**Add a new category:** add an entry to `CATEGORIES` in `src/data/vocabulary.js`, then add matching cards with that `c` id to `RAW`.

**Add more cards:** just push more entries into the `RAW` array. The app rebuilds IDs and merges them into stored progress automatically.

**Change "due" logic:** tweak the `THREE_DAYS` threshold in `src/contexts/AppContext.jsx`.

---

## Keyboard reference

| Key | Action |
|---|---|
| `→` | Mark correct |
| `←` | Mark still learning |
| `Space` | Flip card |
| `S` | Skip |
| `F` | Toggle favorite |

---

## Credits

Vocabulary sourced from:

- **Goethe-Zertifikat A2** – Alphabetische Wortliste (Goethe-Institut, 2016)
- **Goethe-Zertifikat B1** – Wortliste
- **Aspekte Neu B2** – Alphabetische Wortliste (Hueber / Klett)
- Curated news-topic vocabulary (politics, finance, law, weather)

App design and code: one-shot build, Wortschatz · 2026.

## License

MIT for the app code. Vocabulary lists remain © their respective publishers and are included here under fair-use educational quoting.
