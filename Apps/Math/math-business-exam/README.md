# Mathematics for Business — Interactive Exam Prep App

A fast, local-first interactive study and exam-preparation web application covering **Chapter 2 (Limits)** and **Chapter 3 (Matrices)** from *Mathematics for Business*.

## Key Features

- **Less Words, More Math:** Visual rule cards, symbol legends, color-coded step chains, and 5 interactive SVG/DOM visualizers.
- **Progressive Active Recall:** Every practice question keeps its hint, step-by-step solution, and final answer strictly hidden until clicked, with persistent `✓ Got It` and `↻ Review Later` tracking in `localStorage`.
- **Safe Bilingual Support (`EN` | `EN + AR` | `AR`):** Global 3-state language switcher plus per-card `AR ع` peek buttons, with strict BiDi isolation so every formula, parenthesis, and Western digit (`0–9`) remains Left-to-Right (`LTR`).
- **Mock Exam Mode:** Randomized exam sheets (`5` / `10` / `15` questions) scoped to Chapter 2, Chapter 3, or a balanced Full Exam Mix with timer and topic-by-topic mastery breakdown.
- **Formula Cheat Sheet Drawer:** Searchable right slide-over reference (`F` shortcut) with direct lesson jump links and print support. Also available as Markdown in [`docs/formula-cheatsheet.md`](docs/formula-cheatsheet.md).

## Running Locally

### Option 1: Double-Click (`file://`)
Simply open `index.html` directly in Chrome, Edge, Firefox, or Safari. The app automatically loads the pre-bundled `js/data-bundle.js` with zero CORS errors.

### Option 2: Local HTTP Server
```bash
npx serve .
# or
python -m http.server 8080
```
Then visit `http://localhost:8080`.

## Updating Content & Running Verification

Edit the source-of-truth JSON files in `data/` (`syllabus.json`, `ch2-limits.json`, `ch3-matrices.json`), then run:

```bash
# Re-bundle data/*.json -> js/data-bundle.js for file:// compatibility
node scripts/bundle-data.mjs

# Validate JSON schemas, BiDi rules, LaTeX balance, and arithmetic ground truth
node scripts/verify-content.mjs
```

## Keyboard Shortcuts

- `←` / `→` — Previous / Next lesson
- `F` — Toggle Formula Cheat Sheet drawer
- `Esc` — Close Formula Drawer or mobile sidebar
