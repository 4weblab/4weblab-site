# 4 Web Lab

Sito pubblico di 4 Web Lab, sviluppato con Astro e pubblicato su Netlify.

- `src/pages/` contiene le pagine e gli endpoint pubblici.
- `src/features/servizi-digitali/` contiene il template e i dati delle pagine locali.
- `public/` contiene gli asset pubblici e i redirect Netlify.
- `scripts/` contiene i controlli e le elaborazioni eseguiti durante la build.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

La build di produzione genera `dist/` e verifica link interni, dati strutturati e sitemap.
