# Copilot Instructions

This repository uses a Cloudflare Workers + Vite + TanStack React Start stack.
Refer to `AGENTS.md` for architecture, build, and implementation conventions.

## Project behavior
- Use `@tanstack/react-router` routes; do not switch to `react-router-dom`.
- Keep server-side code compatible with Cloudflare Workers and read runtime secrets from `env`.
- Preserve SSR error handling in `src/server.ts`; do not remove or bypass the branded error wrapper.
- `vite.config.ts` extends `@lovable.dev/vite-tanstack-config`; do not duplicate plugins already handled by that shared config.
- Tailwind CSS is configured with Tailwind v4 and imported via `?url` for SSR.

## Developer workflow
- `npm run dev` — start local development.
- `npm run build` — production build.
- `npm run preview` — preview production build.
- `npm run lint` — ESLint.
- `npm run format` — Prettier.

## Response style for this workspace
- Answer in Uzbek when the user asks in Uzbek.
- Keep responses short and precise.
- Only answer the user’s question; avoid extra commentary.
- If the user sends English text, check grammar only.
- Do not translate or explain grammar in ordinary conversation.
- If the user says “faqat tekshir”, return only the correct variant with no explanation.
