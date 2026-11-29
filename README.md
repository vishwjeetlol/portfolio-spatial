# Vishwjeet Chavan — 5-book showcase
`npm install && npm run dev` · `npm run build` (output `dist/`, SPA rewrites in `vercel.json`)
- Pothi URLs: edit `pothiUrl` in `src/data/books.ts` (null = disabled "link coming soon" button).
- Promo: `promo/index.html` (Bang Motion). Re-render: serve `promo/` on :5178, then `node vendor/bang-motion/scripts/export-frames.mjs` + ffmpeg.
- QA: `npm run build && npx vite preview --port 4173` then `node qa/audit.mjs`.
