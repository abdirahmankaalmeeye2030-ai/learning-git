# 90 Days of Surah Al-Baqarah

A mobile-first Progressive Web App for tracking a 90-day Surah Al-Baqarah recitation challenge — one milestone a day, with progress, streaks, and celebrations stored entirely on-device.

## Features

- 90-day journey with one unlockable milestone per day; only the current day can be marked complete
- Live progress ring, current streak, days completed/remaining, and a weekly rhythm strip
- Milestone celebrations at days 10, 30, and 60, and a certificate screen on day 90
- All progress persisted to `localStorage`, survives refresh/close, with a reset flow in Settings
- Installable on Android/desktop (`beforeinstallprompt`) and iOS (manual "Add to Home Screen"), works offline after install via a Workbox-generated service worker

## Development

```bash
npm install
npm run dev       # start dev server
npm run build     # type-check + production build
npm run lint      # oxlint
npm run generate:icons  # regenerate public/icons/*.png from scripts/generate-icons.mjs
```

## Stack

Vite, React 19, TypeScript, Tailwind CSS (Material 3 tokens), vite-plugin-pwa. No router or state-management library — a small hash-based router and a `useReducer` + Context store cover the app's needs.
