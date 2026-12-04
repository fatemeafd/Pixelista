# Pixelista

Team portfolio / resume site. React + TypeScript + Vite. Persian UI, RTL layout.

## Commands

- `npm run dev` → http://localhost:5173
- `npm run build` → typecheck + production build
- `npm run lint` → oxlint
- `npm run test` → vitest
- `npm run preview` → preview production build

Before claiming work is done, run `npm run lint`, `npm run test` and `npm run build` when practical.

## Structure

- `src/types/` → types only (`Member` and similar). Importable from everywhere; imports nothing but types.
- `src/data/` → static data (e.g. `members`). No React, no fetch.
- `src/components/` → reusable UI + colocated CSS with the same basename.
- `src/pages/` → route pages + colocated CSS.
- `src/App.tsx` → layout and routes only (`Header` / `Footer` / `Routes`).
- `src/main.tsx` → `createRoot`.
- `public/` → fonts, svgs, images, and other static assets.

## Conventions

- Functional components with `default export`.
- Styles: one CSS file per component/page; use `:root` variables from `src/index.css`.
- Class names: simple / light BEM (e.g. `member-card`, `member-page__avatar`).
- Routing with `react-router-dom`: `/` (Home), `/team`, `/team/:slug`, `/projects`, `/projects/:id`, `/blog`, `/blog/:slug`, and `*` (NotFound).
- Home projects list must be data-driven from `src/data/projects.ts` (do not hardcode selected project IDs in `src/pages/Home.tsx`).
- UI copy stays Persian; keep the page RTL.
- Strict TypeScript: no `any`, no `@ts-ignore`, no non-null assertions (`!`) unless strongly justified.
- Do only what was asked; no broad refactors or new dependencies without approval.

## AI usage and security

- AI use is allowed if logged in `AI-USAGE.md`.
- Never put passwords, tokens, API keys, or `.env` contents in the assistant chat.
- Do not commit `.env*` files or write their contents into code or commit messages.
- Do not commit `node_modules/` or `dist/`.

## Never

- Create or delete files outside the task scope.
- Break the folder pattern without reason (data stays in `src/data` for now).
- Commit or push unless explicitly asked.
