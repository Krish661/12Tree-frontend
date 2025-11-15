# 12Tree – Sing to Learn (Frontend)

A React + TypeScript + Vite single-page app styled with Tailwind CSS. Optimized for tablets/laptops with a playful, preschool-friendly UI.

## Tech stack
- React 18 + TypeScript
- Vite 5
- React Router v6
- Tailwind CSS 3

## Scripts
- `npm run dev` – start dev server
- `npm run build` – production build
- `npm run preview` – preview built app

## Getting started
1. Install dependencies
   ```bash
   npm install
   ```
2. Start the dev server
   ```bash
   npm run dev
   ```
3. Open the URL printed by Vite (typically http://localhost:5173)

## Project structure
- `src/components/` shared UI: Sidebar, Header, ModeSwitcher, SongCard, LessonCard, FlashcardViewer, AudioPlayer, SongModal.
- `src/pages/` top-level routes: Library, Learn, MagicSongs, Cards.
- `src/context/` simple app context for user profile.
- `src/hooks/` hooks for songs/lessons.
- `src/api/` API stubs for integration.
- `src/styles/` Tailwind config lives at project root; global styles in `src/index.css`.

## Routes
- `/library` – Your songs (grid + modal)
- `/learn` – Lessons (hard skills + life skills)
- `/magic` – Magic songs (prompt → generated song demo)
- `/cards` – Flashcards (large card viewer)

## Notes
- Audio uses a demo MP3 URL to work out-of-the-box. Replace with backend URLs later.
- Tailwind theme includes pastel colors: skybg, lime, orange, yellow, pink, purple.
- Keyboard/focus styles via `focus-ring` utility, ARIA labels on interactive elements.
