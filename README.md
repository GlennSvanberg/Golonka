# Klassisk polsk golonka

Mobilvänlig receptsida för **Klassisk polsk golonka med ben (utan senap)**.

Byggd med TanStack Start, React, TypeScript, Vite och Tailwind CSS. Konfigurerad för Vercel via Nitro.

Live: [https://golonka.glennsvanberg.se](https://golonka.glennsvanberg.se)

## Kom igång

```bash
npm install
npm run dev
```

Öppna [http://localhost:3000](http://localhost:3000).

## Produktion

```bash
npm run typecheck
npm run build
npm run preview
```

## Vercel

1. Importera GitHub-repot i Vercel.
2. Behåll ramverket **TanStack Start**.
3. `vercel.json` sätter `"framework": "tanstack-start"`.
4. `vite.config.ts` använder `nitro()` så Vercel-presetet väljs automatiskt vid bygge.

Hero-bilden är valfri. Lägg en fotorealistisk bild på `public/images/golonka-hero.webp` så visas den i sidhuvudet. Saknas filen används en varm editorial-gradient.
