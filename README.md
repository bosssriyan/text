# Riyan Converter

A simple, fast case converter and bold text generator. Static SPA built with Vite + React + Tailwind CSS.

## Local development

```bash
pnpm install
pnpm dev
```

## Build

```bash
pnpm build   # outputs to dist/public
```

## Deploy to Vercel

1. Push this repo to GitHub.
2. In Vercel: Add New Project → Import the repo.
3. Vercel reads `vercel.json` automatically (build: `pnpm build`, output: `dist/public`). No extra settings needed.
