# PetroTerm — Oil & Gas Knowledge Base

PetroTerm is a bilingual (Arabic/English), static petroleum glossary and engineering calculator website.

## Features
- Arabic and English interface and terminology.
- Search across English/Arabic terms, definitions, formulas and related terms.
- Fourteen petroleum disciplines.
- Term detail pages with definitions, explanations, formulas, units, examples, applications and notes.
- Favorites stored locally in the browser.
- Dark and light themes.
- Educational calculator: API gravity.
- PWA manifest and service worker for offline use after the first successful visit.

## Run locally
Because the glossary data is loaded with `fetch()`, open the project through a local HTTP server rather than opening `index.html` directly.

With Python installed:
```bash
python -m http.server 8000
```
Then open `http://localhost:8000`.

## Add a new term
Add an object to the relevant JSON file inside `data/terms/`. Follow this structure:

```json
{
  "id": "new-term",
  "term_en": "New Term",
  "term_ar": "المصطلح الجديد",
  "category": "reservoir",
  "definition_en": "Clear technical definition in English.",
  "definition_ar": "تعريف عربي علمي واضح.",
  "formula": "Relevant equation or calculation method",
  "unit": "Unit(s)",
  "related_terms": ["Related term 1", "Related term 2"],
  "applications": "Where and why the term is used.",
  "example": "A worked example with units and assumptions.",
  "notes": "Limitations, assumptions or technical cautions."
}
```

`category` must match an ID in `data/categories.json`. Keep IDs unique. If you create a new discipline, add its metadata to `categories.json`, create its JSON file, and add the filename to the `files` array in `js/app.js` and the precache list in `service-worker.js`.

## Technical notes
- No build step or framework is required.
- Browser storage is used for favorites and theme preference.
- The service worker requires HTTPS or localhost; it does not work from `file://`.
- The Google Fonts import is an optional online enhancement; system fonts are used if unavailable.
- Validate all technical content and unit conventions against authoritative references before operational use. Calculator is an educational aid, not an engineering design tool.

## Project structure
- `index.html`: page structure
- `css/main.css`: visual system and responsive layout
- `js/app.js`: search, filtering, favorites, language, theme, calculators and modal details
- `data/categories.json`: disciplines
- `data/terms/*.json`: glossary entries by discipline
- `assets/icons/`: favicon and install icons
- `manifest.json`, `service-worker.js`: PWA/offline support
