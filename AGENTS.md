# AGENTS

This repository is a Cloudflare Workers + Vite + TanStack React Start app.
The AI agent should use this file to understand project structure, conventions, and the correct build/runtime flow.

## Core architecture
- Frontend is built with `@tanstack/react-start`, `@tanstack/react-query`, and `@tanstack/react-router`.
- The app is rendered on the server via Cloudflare Workers using `src/server.ts`.
- `vite.config.ts` uses `@lovable.dev/vite-tanstack-config`, which already provides React, Tailwind v4, tsconfig path aliasing, Cloudflare build support, and other required plugins.
- Do not duplicate plugins that are already included by `@lovable.dev/vite-tanstack-config`.

## Important files
- `package.json` - main scripts, dependencies, and dev tools.
- `wrangler.jsonc` - Cloudflare Workers deployment entry (`src/server.ts`).
- `vite.config.ts` - custom Vite configuration for the TanStack Start server entry.
- `src/server.ts` - Cloudflare worker entrypoint, SSR error handling, and `/api/gemini` proxy.
- `src/routes/__root.tsx` - root route, document shell, and React Query provider.
- `src/routes/*.tsx` - route pages.
- `src/components/` - shared UI components and layout helpers.
- `src/lib/` - error capture, error page rendering, and utility logic.

## Conventions to follow
- Use `@tanstack/react-router` route definitions, not `react-router-dom`.
- Server-side code must be compatible with Cloudflare Workers and use the `env` object for runtime secrets.
- `src/server.ts` normalizes SSR failures into branded HTML responses.
- Tailwind CSS is configured with Tailwind v4 and imported via `?url` for SSR.
- Keep route-specific logic inside `src/routes` and shared UI inside `src/components`.

## Environment and runtime notes
- The `/api/gemini` endpoint depends on `GROQ_API_KEY`.
- `src/server.ts` uses `dotenv/config` for local development and also reads `env` from the Cloudflare worker runtime.

## Scripts
- `npm run dev` — start Vite dev server.
- `npm run build` — build the app.
- `npm run build:dev` — build in development mode.
- `npm run preview` — preview production build.
- `npm run lint` — run ESLint.
- `npm run format` — run Prettier.

## Agent behavior
- Prioritize fixes that preserve SSR error handling and Cloudflare compatibility.
- When changing Vite config, follow the comment in `vite.config.ts` and do not re-add plugins already managed by the shared config.
- Avoid introducing duplicate React, Tailwind, or Cloudflare build tooling.
- Keep modifications minimal and consistent with the existing TanStack Start app structure.
