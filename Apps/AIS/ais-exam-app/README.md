# AIS Exam & Study App — Chapters 12 & 13

A zero-dependency, offline-ready web exam simulator and active-recall study tool covering **Chapter 12 (The Revenue Cycle)** and **Chapter 13 (The Expenditure Cycle)** derived strictly from the 88-page Pearson AIS slide deck (`12-1` to `12-45` and `13-46` to `13-88`).

## Quick Start

### Option 1: Zero-Server / Double-Click (`file://`)
Simply double-click **`index.html`** in any modern browser (Chrome, Edge, Firefox, Safari).  
The app automatically loads from `data/offline-bundle.js` when opened via `file://` with **zero CORS errors**.

### Option 2: Local HTTP Server (Live `.json` & `.md` Loading)
Run either command inside `ais-exam-app/`:
```bash
# Using Python 3
python -m http.server 8080

# Or using Node.js
npx serve .
```
Then open `http://localhost:8080`. Over HTTP, the app fetches live `.json` and `.md` files directly (falling back to `data/offline-bundle.js` if offline).

## Included Features
- **Dashboard**: Overall mastery %, Ch. 12 vs. Ch. 13 progress bars, 10-module heatmap, quick launchers (*Continue Studying*, *Weakest Topic*, *Missed & Flagged*, *Quick 15-Q Mixed Quiz*), and exam history.
- **Active Study Mode (1-Click Answer Reveal)**: 122 curated questions across 5 AIS formats (`MCQ`, `Select All`, `True/False`, `Audit Scenarios`, `Short Recall`). Click **Show Answer** (or press `Space`) to instantly reveal the answer, explanation, distractor breakdown, study tip, and clickable **Slide Reference Pill**.
- **Exam Simulator**: Scope presets or custom module checkboxes, timer (`No Timer`, `15m`, `30m`, `60m`), optional **1-Click Answer Peek** toggle, live Question Palette grid, auto-save/refresh recovery, score report by module, and 1-click *Retry Missed Questions*.
- **Threat ↔ Control Lab**: 1-click Recall Mode (Threat → Controls and reverse Controls → Threat) plus an interactive 4-pair Matching Drill covering every threat & control across all 10 curriculum modules.
- **Org Chart & SoD Lab**: Responsive visual organization charts faithfully replicating Slides `12-10` and `13-55` (horizontal tree on desktop, nested hierarchy on phones) plus a 14-case Segregation of Duties Violation Quiz.
- **Flashcards**: 56 high-yield 1-click flip cards covering Documents, Acronyms & IT, Methods & Comparisons, Roles & Reporting, and Key Exceptions.
- **Study Notes & Mirror Matrix**: Live-searchable Markdown study guides (`ch12-revenue-cycle.md`, `ch13-expenditure-cycle.md`, and `cycle-comparison.md`) linked directly from every slide pill.
- **Optional Arabic Companion Translation (`عربي`)**: English always remains the main interface and exam language. Toggle **`عربي`** in the top bar (or press `T`, or toggle in Settings) to display Arabic translations right alongside English questions, options, explanations, flashcards, threats/controls, org charts, SoD cases, and side-by-side Study Notes — or click **`+ عربي`** on any single card to translate just that item.
- **Cross-Device Sync**: Export progress as `.json` in Settings (`⚙`) and import on another device.

## Desktop Keyboard Shortcuts
| Key | Action |
| :--- | :--- |
| `Space` | 1-Click Show/Hide Answer or Flip Flashcard |
| `1` – `4` | Select Option A / B / C / D |
| `←` / `→` | Previous / Next Question, Threat, Case, or Flashcard |
| `F` | Flag / Unflag Current Question |
| `T` | Toggle Arabic Translation alongside English |
| `D` | Toggle Light / Dark Theme |
| `?` | Open / Close Keyboard Shortcuts Legend |
| `Esc` | Close Open Modals |

*(Shortcuts pause automatically when typing in search boxes or text inputs.)*

## Editing Content & Rebuilding the Offline Bundle
1. Edit any file in `data/` (`questions.json`, `threats-controls.json`, `flashcards.json`, `org-charts.json`) or `content/` (`*.md`).
2. Regenerate the `file://` fallback bundle so double-clicking `index.html` stays in sync:
   ```bash
   node scripts/build-offline-bundle.mjs
   ```
