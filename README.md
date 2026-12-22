# ISDS Sharif Website

Static website for the Sharif Information and Data Science Center (ISDS), built with Astro 7 and Tailwind CSS. The site is bilingual: Persian is the default locale (`/`) and English lives under `/en/`.

## Requirements

- Node.js 22+
- npm

## Commands

```sh
npm ci                 # install dependencies
npm run dev            # start local dev server at http://localhost:4321
npm run build          # build production site into dist/
npm run preview        # preview production build

./node_modules/.bin/astro dev --background   # run dev server in background
./node_modules/.bin/astro dev status
./node_modules/.bin/astro dev logs
./node_modules/.bin/astro dev stop
```

## Project Structure

```text
src/
├── components/        # shared UI, header/footer, language switcher, sections
├── data/
│   ├── site.ts        # Persian/default content collections
│   ├── site.en.ts     # English content collections (same shape/slugs)
│   └── index.ts       # getContent(lang)
├── i18n/
│   ├── config.ts      # locale constants, detection, URL helpers, hreflang
│   ├── ui.ts          # shared UI strings (nav, footer, labels)
│   └── pages.ts       # page-specific copy dictionaries
├── layouts/
│   └── BaseLayout.astro
├── pages/             # Persian routes (default, no prefix)
│   └── en/            # English route wrappers mirroring every page
├── scripts/           # progressive enhancement (nav, forms, motion, etc.)
└── styles/            # design tokens and global styles
```

Public assets (logo, images, fonts, catalog files) live in `public/`. Brand and design reference are in `docs/brand.md`; localization details are in `docs/i18n.md`.

## Localization Quick Reference

- Detect locale inside a page or component from `Astro.url`:
  `const lang = getLocaleFromPath(Astro.url.pathname);` or `getLocaleFromUrl(Astro.url)`.
- Load localized content: `const site = getContent(lang);`
- Load shared UI strings: `const ui = getUi(lang);`
- Localize every internal link: `localizePath('/courses', lang)` → `/courses` (fa) or `/en/courses` (en).
- Every English route is a thin wrapper under `src/pages/en/...` importing the matching Persian-root page. Shared page code detects `lang` from the current URL, so both routes render the same components with localized content and copy.

See [docs/i18n.md](docs/i18n.md) for the full workflow when adding pages, content, or strings.
