# Backend Prep Hub

A Next.js study portal for backend engineering, AI/ML, databases, system design, operating systems, computer networks, JavaScript, TypeScript, Node.js, and Python DSA.

## Features

- **8 Study Guides**: Structured interview guides from `../int_prep/*.md` with 24 inline SVG architecture diagrams and Quiz Mode.
- **2,210+ Theory Q&As**: Story-driven, random-shuffled theory cards on the homepage with topic filters, Self-Test blur, audio playback (`speechSynthesis`), swipe/keyboard navigation, and font scaling.
- **Global Quick Jump (`Ctrl/Cmd + K`)**: Instant search across all theory cards and study guides.
- **Offline PWA**: Installable web app with service worker caching and dark/light Zinc theme.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production Build

```bash
npx next build --webpack
npm run start
```
