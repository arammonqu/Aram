# Implementation Plan: *Mathematics for Business* Interactive Exam Prep App

This document is a complete, execution-ready blueprint for building a local-first interactive study web application covering **Chapter 2 (Limits)** and **Chapter 3 (Matrices)** from *Mathematics for Business*.

---

## 1. Core Product Goals & Design Philosophy

1. **Less Words, More Math:** Every concept uses visual formulas, color-coded math steps, symbol legends, and concise 2–6 word step labels instead of long paragraphs.
2. **Progressive Active Recall:** Every lesson ends with targeted practice questions whose **hints, step-by-step solutions, and final answers stay hidden** until the user explicitly opens them.
3. **Bilingual (English Primary + Arabic Support) with Zero BiDi Breakage:**
   - Main UI and primary labels are in **English**.
   - Arabic translations are toggleable globally (`EN` | `EN + AR` | `AR`) and per card.
   - **Strict Rule:** All mathematics, numerals (`0–9`), symbols (`x, y, f(x), lim, det, A^t, A^{-1}`), and equation flow **ALWAYS stay in English and Left-to-Right (`LTR`)**, even inside Arabic explanations.
4. **Zero-Friction Local Usage:** Works both via a local HTTP server **and** by double-clicking `index.html` (`file://`), with progress saved in `localStorage`.

---

## 2. Technology Stack & Architecture

- **Frontend:** Vanilla HTML5, CSS3 (Grid/Flexbox + CSS Custom Properties), Modular JavaScript (ES6). No heavy build frameworks required.
- **Math Rendering:** **KaTeX** (`v0.16.11` via CDN with explicit `katex.render()` calls—never blind DOM auto-render—to guarantee BiDi safety).
- **Fonts:**
  - UI/English: `Inter` or system sans-serif.
  - Arabic: `Cairo` or `Tajawal` (loaded via Google Fonts with system Arabic fallback).
  - Math: KaTeX native Computer Modern fonts.
- **Data Format:** Structured `.json` files as single source of truth + a lightweight build helper script (`scripts/bundle-data.mjs`) that writes `js/data-bundle.js` so `index.html` runs seamlessly even on `file://` (avoiding browser CORS errors on `fetch()`).
- **Documentation & Printable Sheet:** `.md` files (`README.md`, `docs/formula-cheatsheet.md`) that also feed an in-app Printable Cheat Sheet view.

### Directory Structure

```text
math-business-exam/
├── index.html                    # Main SPA entry point
├── README.md                     # Setup, running, and study guide overview
├── docs/
│   └── formula-cheatsheet.md     # Concise printable Ch.2 & Ch.3 formula sheet (EN + AR)
├── css/
│   ├── tokens.css                # Colors (light/dark themes), spacing, typography, math highlight colors
│   ├── layout.css                # Responsive sidebar + main stage + drawers
│   ├── components.css            # Rule cards, step chains, reveal panels, badges, tabs
│   └── bidi.css                  # STRICT BiDi & LTR-math isolation rules
├── data/
│   ├── syllabus.json             # App metadata, chapter navigation tree, symbol glossary
│   ├── ch2-limits.json           # All Ch.2 lessons, rules, worked examples, and exercises
│   └── ch3-matrices.json         # All Ch.3 lessons, rules, worked examples, and exercises
├── js/
│   ├── app.js                    # Bootstrapping, state management, routing (hash-based)
│   ├── state.js                  # localStorage persistence (mastered, review flags, language mode, theme)
│   ├── data-loader.js            # Loads data/*.json via fetch() with automatic fallback to data-bundle.js
│   ├── data-bundle.js            # Auto-generated fallback bundle for file:// offline opening
│   ├── math-bidi.js              # Safe KaTeX renderer + inline EN/AR BiDi isolation parser
│   ├── render-lesson.js          # Renders symbol cards, rule cards, step chains, and practice cards
│   ├── visualizers.js            # Interactive SVG/DOM visual tools (limit graph, Sarrus, Cramer, flowchart)
│   ├── exam-mode.js              # Mock exam generator, hidden-solution quiz runner, score summary
│   └── cheatsheet.js             # Quick-access formula reference drawer (searchable)
└── scripts/
    ├── bundle-data.mjs           # Bundles data/*.json -> js/data-bundle.js
    └── verify-content.mjs        # Validates JSON schemas, tests KaTeX parsing, verifies math answers
```

---

## 3. Critical Specification: BiDi & Always-LTR Math Safety (`css/bidi.css` & `js/math-bidi.js`)

The agent **must** implement these exact safeguards so Arabic text never reverses equations, flips parentheses like `(x - 1)` into `)x - 1(`, or breaks layout alignment:

### 3.1 Layout Direction Contract
- `<html lang="en" dir="ltr">` **never changes to `dir="rtl"`**. Navigation, math cards, grids, and buttons always keep a predictable LTR structure.
- Only dedicated Arabic text containers receive `dir="rtl"`.

### 3.2 Mandatory CSS Rules (`css/bidi.css`)
```css
/* Arabic prose containers: strictly isolated RTL */
.ar-text {
  direction: rtl;
  unicode-bidi: isolate;
  text-align: right;
  font-family: 'Cairo', 'Tajawal', 'Segoe UI', Tahoma, sans-serif;
  line-height: 1.75;
}

/* ALL math containers: strictly forced LTR & isolated */
.math-block,
.math-inline,
.katex,
.katex-display {
  direction: ltr !important;
  unicode-bidi: isolate !important;
  font-feature-settings: "lnum" 1; /* Western 0-9 numerals only */
}

.math-block {
  display: block;
  overflow-x: auto;
  text-align: center;
  padding: 0.75rem 1rem;
}

.math-inline {
  display: inline-block;
  margin: 0 0.2em;
  vertical-align: baseline;
}
```

### 3.3 Safe Inline Parser (`js/math-bidi.js`)
- Never inject raw LaTeX inside an Arabic string without isolation.
- In JSON, inline math inside `en` or `ar` strings uses `$...$` delimiters (e.g., `"عندما $x \\to 4$ نلاحظ أن $|A| \\neq 0$"`).
- `renderFormattedText(text, isArabic)` splits on `$([^$]+)$`:
  - Text segments are escaped safely as plain text nodes.
  - Math segments are wrapped in `<bdi class="math-inline" dir="ltr"></bdi>` and rendered via `katex.render(latex, el, { throwOnError: false, displayMode: false })`.
- Display equations live in their own dedicated `math` JSON field (completely separate from `en` and `ar` prose) and render inside `<div class="math-block" dir="ltr">`.
- **No Eastern Arabic numerals (`٠١٢٣٤٥٦٧٨٩`) anywhere in JSON or rendered DOM.**

### 3.4 Language Modes
Provide a 3-state pill switch in the top bar:
- `EN`: English labels/notes only (cleanest, minimal text).
- `EN + AR`: English label + compact muted Arabic line directly underneath (default recommended mode).
- `AR`: Arabic explanation text only, while all headings/math/symbols stay English/LTR.

---

## 4. Data Schema (`data/*.json`)

Every chapter JSON file must conform to this exact structure:

```json
{
  "id": "ch2",
  "number": 2,
  "title": { "en": "Limits", "ar": "النهايات" },
  "lessons": [
    {
      "id": "ch2-l1",
      "code": "2.1",
      "title": { "en": "Concept & Existence of Limits", "ar": "مفهوم النهاية وشرط وجودها" },
      "symbols": [
        {
          "math": "\\lim_{x \\to a^-} f(x)",
          "en": "Left-hand limit (x approaches a from values < a)",
          "ar": "النهاية من اليسار (اقتراب $x$ من $a$ بقيم أصغر)"
        }
      ],
      "rules": [
        {
          "id": "rule-limit-exists",
          "label": { "en": "Existence Condition", "ar": "شرط وجود النهاية" },
          "formula": "\\lim_{x \\to a^-} f(x) = \\lim_{x \\to a^+} f(x) = m \\implies \\lim_{x \\to a} f(x) = m",
          "condition": { "en": "where $m \\in \\mathbb{R}$; if unequal $\\implies$ DNE", "ar": "حيث $m$ عدد حقيقي؛ وإلا فالنهاية غير موجودة" },
          "tip": { "en": "Both sides must match.", "ar": "يجب أن تتساوى النهاية اليمنى واليسرى." }
        }
      ],
      "visualizer": "limit-hole-graph",
      "examples": [
        {
          "id": "ex-2-1",
          "problem": "\\lim_{x \\to 4} \\frac{\\sqrt{x} - 2}{x - 4}",
          "methodTag": { "en": "Numerical & Graphical", "ar": "جدول ورسم بياني" },
          "steps": [
            {
              "math": "x \\to 4^- : 3.99999 \\implies f(x) \\approx 0.25000016",
              "note": { "en": "From left $\\to 0.25$", "ar": "من اليسار تقترب من $0.25$" }
            },
            {
              "math": "x \\to 4^+ : 4.00001 \\implies f(x) \\approx 0.24999984",
              "note": { "en": "From right $\\to 0.25$", "ar": "من اليمين تقترب من $0.25$" }
            },
            {
              "math": "\\lim_{x \\to 4} \\frac{\\sqrt{x} - 2}{x - 4} = 0.25",
              "note": { "en": "Equal $\\implies$ limit exists", "ar": "متساويتان $\\implies$ النهاية موجودة" }
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "q-ch2-l1-1",
          "source": "Textbook p.23",
          "difficulty": "easy",
          "prompt": { "en": "Evaluate:", "ar": "أوجد النهاية:" },
          "math": "\\lim_{x \\to 2\\sqrt{3}} 10",
          "hint": { "en": "Limit of a constant.", "ar": "نهاية الثابت دائماً تساوي نفس الثابت." },
          "steps": [
            {
              "math": "\\lim_{x \\to a} c = c \\implies \\lim_{x \\to 2\\sqrt{3}} 10 = 10",
              "note": { "en": "Constant rule", "ar": "قاعدة الثابت" }
            }
          ],
          "answer": "10"
        }
      ]
    }
  ]
}
```

### Color-Coding Convention Inside LaTeX (Less Words, Instant Understanding)
Use consistent KaTeX `\color{#hex}{...}` tokens across worked examples and solutions:
- `#2563eb` (Blue): Target substitution value / main diagonal / replaced column.
- `#e11d48` (Crimson): Canceled factor (e.g., `(x - a)`), secondary diagonal, or negated entries.
- `#059669` (Emerald): Resulting simplified form / final answer.
- `#d97706` (Amber): Conjugate multiplier or derivative step in L'Hôpital.

---

## 5. Complete Curriculum & Exam Content Inventory

The agent must populate **all** lessons below into `data/ch2-limits.json` and `data/ch3-matrices.json`, ensuring **every textbook rule, symbol, example, and exercise** is covered.

### Chapter 2: Limits (`data/ch2-limits.json`)

| Lesson | Topic | Mandatory Rules, Symbols & Examples | Built-in Practice Questions (Hidden Solutions) |
| :--- | :--- | :--- | :--- |
| **2.1** | **Limit Concept, Graph & Existence** | Left limit $x \to a^-$, right limit $x \to a^+$, existence condition ($\lim^- = \lim^+ = m \in \mathbb{R}$), non-existence ($\lim^- \neq \lim^+$). Example: $f(x)=\frac{\sqrt{x}-2}{x-4}$ table & hole at $(4, 0.25)$. | 3 questions: piecewise/one-sided existence check, reading hole limit from values, identifying DNE. |
| **2.2** | **Limit Laws (Theories)** | 1) Constant $\lim c = c$. Given $\lim f(x)=l, \lim g(x)=m$: (I) Sum $l+m$, (II) Diff $l-m$, (III) Product $l\cdot m$, (IV) Quotient $l/m\; (m\neq 0)$, (V) Scalar $\lim cf(x)=c\cdot l$, (VI) Power $l^n$, (VII) Root $\sqrt[n]{l}\; (l>0, n\in\mathbb{Z}^+)$. Worked examples from pp. 23–25 ($\lim_{x\to 3} f=8, g=6$, parts I–X). | **All 10 problems from Ch.2 Ex Q(1) (p.39)** ($\lim_{x\to 5} f=4, g=10$): (1) $14$, (2) $-6$, (3) $40$, (4) $\frac{2}{5}=0.4$, (5) $-28$, (6) $256$, (7) $\sqrt[3]{4}$, (8) $-22$, (9) $-980$, (10) $12$. |
| **2.3** | **Direct Substitution vs. $0/0$ Form** | Always substitute $x=a$ first. If finite real $\to$ Done! Example: $\lim_{x\to 0}\frac{6x+4}{x+1}=4$. If $\frac{0}{0}$ $\to$ Indeterminate ("Unacceptable solution" / حل غير مقبول) $\to$ apply algebraic method or L'Hôpital. Include interactive **Method Decision Flowchart**. | 3 quick diagnostic questions (identify direct sub vs $0/0$ + pick right method). |
| **2.4** | **Method I: Common Factor & Factoring** | Formula toolbox card: GCF, $a^2-b^2=(a-b)(a+b)$, $x-a=(\sqrt{x}-\sqrt{a})(\sqrt{x}+\sqrt{a})$, quadratics, $a^3-b^3=(a-b)(a^2+ab+b^2)$, $a^3+b^3=(a+b)(a^2-ab+b^2)$, nested powers. Worked examples from pp. 25–29: $\frac{x^2-1}{x-1}=2$, $\frac{x\sqrt{x}-x}{x-1}=\frac{1}{2}$, $\frac{x^2-10}{x-\sqrt{10}}=2\sqrt{10}$, $\frac{x^2-10x+24}{x-4}=-2$, $\frac{x^2-x-6}{x+2}=-5$, $\frac{3x-12}{x^2-4x}=\frac{3}{4}$, $\frac{x^3-27}{x-3}=27$, $\frac{x^3+64}{x+4}=48$, $\frac{(x+2)^2-16}{(x-1)^3-1}=\frac{8}{3}$, $\frac{x^4-16}{x^3-x^2-2x}=\frac{16}{3}$, $\frac{(x^2-1)^{10}}{(x^2-2x+1)^5}=1024$. | **Ch.2 Ex Q(2) #1, #2, #3, #5, #6** (plus #4 variant):<br>• $\lim_{x\to 3}\frac{x^2-9x+18}{x-3} = -3$<br>• $\lim_{x\to 1}\frac{x\sqrt{x}-x}{x-1} = \frac{1}{2}$<br>• $\lim_{x\to \sqrt{7}}\frac{x^2-7}{x-\sqrt{7}} = 2\sqrt{7}$<br>• $\lim_{x\to 5}\frac{2x^3-250}{x-5} = 150$<br>• $\lim_{x\to 2}\frac{x^4-16}{x^2-2x} = 16$ |
| **2.5** | **Method II: Conjugates (Single & Double)** | Rule: $(\sqrt{A}-\sqrt{B})(\sqrt{A}+\sqrt{B})=A-B$. Show both single conjugate and double conjugate (square root in both numerator & denominator). Worked examples from pp. 29–30: $\lim_{x\to -3}\frac{\sqrt{6-x}-3}{x+3}=-\frac{1}{6}$, $\lim_{x\to 4}\frac{4-x}{x^2-8\sqrt{x}}=-\frac{1}{6}$, $\lim_{x\to 2}\frac{\sqrt{4-x}-\sqrt{x}}{2-x}=\frac{1}{\sqrt{2}}$, $\lim_{x\to 3}\frac{\sqrt{x^2+7}-4}{2-\sqrt{x+1}}=-3$. | **Ch.2 Ex Q(2) #7, #8, #9**:<br>• $\lim_{x\to 6}\frac{\sqrt{x+3}-3}{x-6} = \frac{1}{6}$<br>• $\lim_{x\to 4}\frac{\sqrt{9-x}-\sqrt{5}}{4-x} = \frac{1}{2\sqrt{5}}$<br>• $\lim_{x\to 4}\frac{\sqrt{x^2+9}-5}{\sqrt{3}-\sqrt{x-1}} = -\frac{8\sqrt{3}}{5}$ |
| **2.6** | **Method III: Numerator Segmentation** | Strategy for cubics/4-term numerators: group terms so each group shares $(x-a)$ with factored denominator, split fraction, cancel, substitute. Worked examples from pp. 30–31: $\lim_{x\to 3}\frac{x^3-3x^2+x-3}{x^2-7x+12}=-10$, $\lim_{x\to 4}\frac{x^3-4x^2+x-4}{x^2+x-20}=\frac{17}{9}$. | **Ch.2 Ex Q(2) #12** + 2 extra exam-style problems:<br>• $\lim_{x\to 5}\frac{x^3-5x^2+x-5}{x^2-2x-15} = \frac{13}{4}$<br>• $\lim_{x\to 2}\frac{x^3-2x^2+x-2}{x^2-5x+6} = -5$<br>• $\lim_{x\to 1}\frac{x^3-x^2+2x-2}{x^2-3x+2} = -3$ |
| **2.7** | **Method IV: Replacement Method (Cube Roots)** | 4-step pattern for $\sqrt[3]{x+k}$: (1) Let $y=\sqrt[3]{x+k}$, (2) $x=y^3-k$, (3) Change limit $x\to a \implies y\to b$, (4) Factor $y^3-b^3=(y-b)(y^2+by+b^2)$ and cancel. Worked examples from pp. 32–34: $\lim_{x\to 2}\frac{\sqrt[3]{x+25}-3}{x-2}=\frac{1}{27}$, $\lim_{x\to 7}\frac{\sqrt[3]{x+1}-2}{x-7}=\frac{1}{12}$, $\lim_{x\to 1}\frac{\sqrt[3]{x}-1}{x-1}=\frac{1}{3}$, $\lim_{x\to 4}\frac{\sqrt[3]{x+60}-4}{x-4}=\frac{1}{48}$. | **Ch.2 Ex Q(2) #10** + 2 practice problems:<br>• $\lim_{x\to 5}\frac{\sqrt[3]{x+120}-5}{x-5} = \frac{1}{75}$<br>• $\lim_{x\to 0}\frac{\sqrt[3]{x+8}-2}{x} = \frac{1}{12}$<br>• $\lim_{x\to 3}\frac{\sqrt[3]{x+24}-3}{x-3} = \frac{1}{27}$ |
| **2.8** | **Method V: Common Denominators** | Fraction algebra box: $\frac{A}{B}-\frac{C}{D}=\frac{AD-BC}{BD}$, $\frac{A/B}{C/D}=\frac{AD}{BC}$, $\frac{A/B}{C}=\frac{A}{BC}$, and sign flip $\frac{a-x}{x-a}=-1$. Worked examples from pp. 34–36: $\lim_{x\to 4}\frac{\frac{1}{x}-\frac{1}{4}}{x-4}=-\frac{1}{16}$, $\lim_{x\to 7}(\frac{1}{x}-\frac{1}{7})(\frac{1}{x-7})=-\frac{1}{49}$, $\lim_{x\to 0}\frac{\frac{1}{x+3}-\frac{1}{3}}{x}=-\frac{1}{9}$, $\lim_{x\to 2}(\frac{1}{x-2}-\frac{4}{x^2-4})=\frac{1}{4}$. | **Ch.2 Ex Q(2) #11** + 2 practice problems:<br>• $\lim_{x\to 3}\left(\frac{1}{x-3}-\frac{6}{x^2-9}\right) = \frac{1}{6}$<br>• $\lim_{x\to 5}\frac{\frac{1}{x}-\frac{1}{5}}{x-5} = -\frac{1}{25}$<br>• $\lim_{x\to 0}\frac{\frac{1}{x+2}-\frac{1}{2}}{x} = -\frac{1}{4}$ |
| **2.9** | **Method VI: L'Hôpital's Rule** | Rule: If $\frac{0}{0}$, $\lim_{x\to a}\frac{f(x)}{g(x)}=\lim_{x\to a}\frac{f'(x)}{g'(x)}$. **Include a compact Mini-Derivative Box** (4 rules only: $(c)'=0$, $(x^n)'=nx^{n-1}$, $(u^n)'=nu^{n-1}u'$, $(\sqrt{u})'=\frac{u'}{2\sqrt{u}}$). Warn: differentiate numerator and denominator *separately* (NOT quotient rule!). Worked examples from pp. 37–38 (Ex 1–6). | 4 mixed exam problems solvable via L'Hôpital (polynomial, square root, binomial power, cubic/quadratic) with step-by-step derivative solutions hidden. |

---

### Chapter 3: Matrices (`data/ch3-matrices.json`)

| Lesson | Topic | Mandatory Rules, Symbols & Examples | Built-in Practice Questions (Hidden Solutions) |
| :--- | :--- | :--- | :--- |
| **3.1** | **Matrix Definition, Order & Types** | Order $A_{m\times n}$ ($m$ rows $\times$ $n$ cols), element $a_{ij}$. Visual taxonomy grid of **all 10 types**: Row ($1\times n$), Column ($m\times 1$), Rectangular ($m\neq n$), Square ($n\times n$), Zero/Null ($O$), Diagonal, Identity ($I_n$), Upper Triangular (zeros below main diag), Lower Triangular (zeros above main diag), Symmetric ($A = A^t$). | **All 8 items from Ch.3 Ex Q(1) (pp. 67–68)**: (1) Row, (2) Column, (3) Rectangular, (4) Diagonal, (5) Identity $I_3$, (6) Upper triangular, (7) Lower triangular, (8) Symmetric. |
| **3.2** | **Matrix Addition, Subtraction, Scalar & Matrix Multiplication** | • $A \pm B$: same order required, element-wise.<br>• $kA$: multiply every entry by scalar $k$.<br>• $A_{m\times p} \cdot B_{p\times n} = C_{m\times n}$: inner dimensions must match; Row $i \cdot$ Col $j$.<br>• Key properties: $AB \neq BA$ in general, $A \cdot I = I \cdot A = A$, $A^2 = AA$, $A^3 = A^2 A$. Worked examples from p. 52. | **Ch.3 Ex Q(2) #1, #2, #4** & **Q(3) #1, #2** (with exact verified answers from Section 6 below). |
| **3.3** | **Transpose of a Matrix ($A^t$) & Properties** | Definition: swap rows and columns ($A_{m\times n} \to A^t_{n\times m}$). **All 5 Properties** (pp. 53–54): (1) $(A^t)^t=A$, (2) $(kA)^t=kA^t$, (3) $(A+B)^t=A^t+B^t$, (4) $(AB)^t=B^tA^t$ (reverse order!), (5) $(ABC)^t=C^tB^tA^t$. Worked examples from pp. 53–54. | **Ch.3 Ex Q(2) #5** ($A^t B^t$) & **Q(3) #5** ($(AB)^t$) + 2 quick property trap checks (e.g., $(AB)^t$ vs $A^tB^t$). |
| **3.4** | **Determinants ($2\times 2$ & $3\times 3$)** | • $2\times 2$: $|A|=ad-bc$ (with cross-arrow diagram).<br>• $3\times 3$ **Method A (Sarrus / Copy 2 Columns)**: sum of 3 down-right diagonals minus sum of 3 up-right diagonals (p. 55).<br>• $3\times 3$ **Method B (Cofactor Expansion)** with $\begin{matrix}+&-&+\\-&+&-\\+&-&+\end{matrix}$ sign grid + pro tip: expand along a row/column containing `0` (p. 56, both Row 1 & Col 3 giving $55$). | 3 questions: one $2\times 2$ det, one $3\times 3$ det via Sarrus, one $3\times 3$ det with a zero using Cofactor expansion. |
| **3.5** | **Properties of Determinants** | **All 8 Properties** (pp. 57–58): (1) Identical rows/cols $\implies |A|=0$, (2) Zero row/col $\implies |A|=0$, (3) $|I_n|=1$, (4) $|AB|=|A||B|$, (5) $|A^n|=|A|^n$, (6) $|A^{-1}|=\frac{1}{|A|}$, (7) $|A^t|=|A|$, (8) Singular $\iff |A|=0$. Show shortcut power (e.g., finding $|A^4|$ without computing $A^4$!). | **Ch.3 Ex Q(2) #6** ($|AB|=-35340$), **Q(3) #3** ($|AB|=110$), **Q(3) #4** ($|AA^{-1}|=1$), **Q(3) #6** ($|A^4|=14641$), plus 2 quick zero-determinant spotter questions. |
| **3.6** | **Singular Matrices & Solving for $x$** | Definition: Square matrix $A$ is **singular** (مصفوفة منفردة) $\iff |A|=0$. Strategy: set $|A|=0$, expand to linear/quadratic equation, factor to find $x$. Worked examples from p. 59 ($x=2,-1$ and $x=1,5$). | **Ch.3 Ex Q(4) #1** ($\begin{bmatrix}3&6\\2&4\end{bmatrix} \to$ Singular) & **Q(4) #2** ($\begin{bmatrix}x-3&2\\1&x-4\end{bmatrix} \to x=2, 5$) + 1 extra practice. |
| **3.7** | **Inverse of a $2\times 2$ Matrix & Solving $AB=C$** | • Condition: $|A|\neq 0$ (non-singular).<br>• Formula: $A^{-1}=\frac{1}{|A|}\cdot\text{adj}(A)$, where for $A=\begin{bmatrix}a&b\\c&d\end{bmatrix}$, $\text{adj}(A)=\begin{bmatrix}d&-b\\-c&a\end{bmatrix}$ (swap main diagonal, negate other diagonal).<br>• Verification: $A\cdot A^{-1}=A^{-1}\cdot A=I_2$.<br>• Solving matrix equation $A\cdot B = C \implies B = A^{-1}\cdot C$ (left-multiply!). Worked examples from pp. 60–61. | **Ch.3 Ex Q(2) #3** ($AA^{-1}=I_3$), **Ch.3 Ex Q(4) #3** ($AB=C \implies B=\begin{bmatrix}10&0\\1&6\end{bmatrix}$), plus 2 inverse calculations. |
| **3.8** | **Solving $2\times 2$ Linear Systems (Inverse Method & Cramer's Rule)** | Side-by-side comparison of both methods on the exact same system!<br>• **Method A (Matrix Inverse):** Write $Ax=b \implies \begin{bmatrix}x\\y\end{bmatrix}=A^{-1}b$. Worked examples from pp. 62–64.<br>• **Method B (Cramer's Rule):** $x=\frac{|D_x|}{|D|}$, $y=\frac{|D_y|}{|D|}$ ($|D|\neq 0$). Visual highlight showing constants $(c_1, c_2)$ replacing col 1 for $D_x$ and col 2 for $D_y$. Worked examples from pp. 65–66. | **Ch.3 Ex Q(5) #1** (Inverse method: $x+2y=5, 7x-6y=5 \implies x=2, y=\frac{3}{2}$) & **Q(5) #2** (Cramer's rule: $2x+y=7, 5x-3y=12 \implies x=3, y=1$) + 1 extra system solvable by both methods. |

---

## 6. Textbook Errata Corrections & Verified Ground-Truth Answers

The agent **must** fix these typos found in the source textbook and use the verified answers below:

### Corrections to Textbook Typos
1. **p. 24, Rule V:** Book prints $\lim cf(x)c*\lim f(x)$. Use $\lim_{x\to a} [c\cdot f(x)] = c\cdot \lim_{x\to a} f(x) = c\cdot l$.
2. **p. 27, Ex 10:** Book writes `-4^2` instead of `(-4)^2`. Always wrap negative bases in parentheses: `(-4)^2 = 16`.
3. **p. 31, Ex 2 & p. 38, Ex 6:** Book misprints `x -> 3` in a middle step; the limit is `x -> 4`.
4. **p. 39, Q(1) #4 & #5:** Ignore handwritten red notes (`0.04`, `-48`). Correct answers are $\frac{4}{10} = \frac{2}{5} = 0.4$ and $-7(4) = -28$.
5. **p. 40, Q(2):** Items #1 and #4 are duplicates ($\lim_{x\to 3}\frac{x^2-9x+18}{x-3}=-3$). Include it once (with a note) and use a distinct factoring problem for extra practice.
6. **p. 53, Transpose Prop 2:** Book prints `(KA^t) = KA^t`. Use $(kA)^t = kA^t$.
7. **p. 57, Det Prop 3:** Book's $I_3$ example mistakenly puts `1` in row 3 col 2. Render true $I_3$ with `0`s off-diagonal.
8. **p. 57, Det Prop 4:** Book writes `Det.(A) = 5, Det.(A) = -7`. Second one is `Det.(B) = -7`.
9. **p. 58, Det Prop 6:** Cut off at margin; full formula is $|A^{-1}| = \frac{1}{|A|}$.
10. **pp. 60–63:** Book spells `Adjont(A)`. Use standard `adj(A)` / `Adjoint(A)`.

### Verified Ground-Truth Matrix Exercise Answers (Ch. 3 Q2–Q5)
- **Q(2)** ($A=\begin{bmatrix}3&5&8\\1&10&6\\4&12&9\end{bmatrix}, B=\begin{bmatrix}0&6&-1\\1&18&8\\6&0&4\end{bmatrix}$):
  1. $A+B = \begin{bmatrix}3&11&7\\2&28&14\\10&12&13\end{bmatrix}$
  2. $2A+3B = \begin{bmatrix}6&28&13\\5&74&36\\26&24&30\end{bmatrix}$
  3. $A\cdot A^{-1} = I_3 = \begin{bmatrix}1&0&0\\0&1&0\\0&0&1\end{bmatrix}$ (since $|A|=-95 \neq 0$)
  4. $A\cdot B = \begin{bmatrix}53&108&69\\46&186&103\\66&240&128\end{bmatrix}$
  5. $A^t\cdot B^t = \begin{bmatrix}2&53&34\\48&281&78\\27&188&84\end{bmatrix}$ *(Highlight trap: $A^t B^t \neq (AB)^t$!)*
  6. $|A\cdot B| = |A|\cdot|B| = (-95)(372) = -35340$
- **Q(3)** ($A=\begin{bmatrix}5&3\\3&4\end{bmatrix}, B=\begin{bmatrix}2&6\\0&5\end{bmatrix}$):
  1. $A\cdot B = \begin{bmatrix}10&45\\6&38\end{bmatrix}$
  2. $A^3 = \begin{bmatrix}251&210\\210&181\end{bmatrix}$ (via $A^2=\begin{bmatrix}34&27\\27&25\end{bmatrix}$)
  3. $|A\cdot B| = 11 \times 10 = 110$
  4. $|A\cdot A^{-1}| = |I_2| = 1$
  5. $(A\cdot B)^t = \begin{bmatrix}10&6\\45&38\end{bmatrix}$
  6. $|A^4| = |A|^4 = 11^4 = 14641$
- **Q(4):** (1) $|A|=12-12=0 \implies$ Singular; (2) $(x-3)(x-4)-2 = x^2-7x+10 = 0 \implies x=2, 5$; (3) $|A|=11,\; B = A^{-1}C = \begin{bmatrix}10&0\\1&6\end{bmatrix}$.
- **Q(5):** (1) $|A|=-20 \implies x=2,\; y=\frac{3}{2}=1.5$; (2) $|D|=-11,\; |D_x|=-33,\; |D_y|=-11 \implies x=3,\; y=1$.

---

## 7. UI/UX & Interactive Features Specification

### 7.1 Visual Layout
- **Top Bar (Sticky):**
  - App Title + Exam Readiness Progress Pill (`X / Y questions mastered`).
  - Language Switcher (`EN` | `EN+AR` | `AR`).
  - Quick Buttons: **Formula Sheet** (slide-over drawer), **Mock Exam**, **Dark/Light Theme Toggle**.
- **Left Sidebar (Collapsible on Mobile):**
  - Chapter 2 (2.1 – 2.9) and Chapter 3 (3.1 – 3.8) navigation items with completion dots.
  - Filter link: **"Review List"** (all questions marked "Need Practice").
- **Main Lesson Stage (Clean Card Stack):**
  1. **Symbol Legend Strip** (compact horizontal chips: symbol in KaTeX + tiny 3-word EN/AR meaning).
  2. **Rule Cards** (bold boxed formula, condition pill, optional 1-line warning/trap tag).
  3. **Interactive Visualizer** (where applicable—see Section 7.2).
  4. **Worked Examples** (vertical step-chain table: Left 70% = clean KaTeX equation, Right 30% = ultra-short EN + optional AR step tag).
  5. **Practice Test Section (Hidden Solutions):**
     - Displays prompt + KaTeX problem + difficulty badge.
     - Action Row: `[Show Hint]` | `[Show Solution]` | `[Hide All]`.
     - Inside the revealed Solution Panel: step-by-step math chain + highlighted Final Answer box + self-grade buttons: `[✓ Got It]` / `[↻ Review Later]` (persisted in `localStorage`).

### 7.2 Dedicated Interactive Visualizers (`js/visualizers.js`)
Keep these pure SVG/HTML+JS, lightweight, and visually self-explanatory (almost zero prose):
1. **`limit-hole-graph` (Lesson 2.1):** SVG graph of $f(x)=\frac{\sqrt{x}-2}{x-4}$ with open circle at $(4, 0.25)$ + interactive slider letting the student drag $x$ toward $4$ from left/right while watching $x$ and $f(x)$ update live.
2. **`limit-flowchart` (Lesson 2.3):** Interactive decision tree: `Plug in x=a` $\to$ `Number? Done` / `0/0?` $\to$ clickable branches (`Polynomial -> Factor / Segment`, `√ -> Conjugate`, `∛ -> Replacement`, `Fractions -> Common Denom`, `Any 0/0 -> L'Hôpital`) that jump directly to the relevant lesson!
3. **`sarrus-visualizer` (Lesson 3.4):** Interactive $3\times 3$ matrix showing the duplicated first 2 columns with toggle buttons: `[Show (+) Down-Diagonals]` (blue arrows) and `[Show (-) Up-Diagonals]` (red arrows) + live formula sum.
4. **`adjoint-visualizer` (Lesson 3.7):** Interactive $2\times 2$ matrix $\begin{bmatrix}a&b\\c&d\end{bmatrix}$ with a `[Animate adj(A)]` toggle visually illustrating **Swap ($a \leftrightarrow d$)** in blue and **Flip Signs ($-b, -c$)** in red.
5. **`cramer-visualizer` (Lesson 3.8):** Toggle buttons `[D]`, `[D_x]`, `[D_y]` that dynamically highlight the constants column $\begin{bmatrix}c_1\\c_2\end{bmatrix}$ sliding into Column 1 or Column 2.

### 7.3 Mock Exam Mode (`js/exam-mode.js`)
- Let user pick scope (`Ch. 2 Only`, `Ch. 3 Only`, `Full Exam Mix`) and question count (`5`, `10`, `15`).
- Generates a shuffled exam sheet from the practice banks with **all hints/solutions locked or collapsed**.
- Includes an optional count-up/countdown timer and per-question `[Reveal Solution & Grade]` button, ending with a topic-by-topic mastery breakdown showing which lessons need revision.

---

## 8. Step-by-Step Execution Plan for the Coding Agent

Execute in these exact phases, verifying after each phase:

### Phase 1: Foundation, Styling & BiDi Math Engine
1. Create directory structure and `index.html` loading KaTeX (`0.16.11` CSS + JS) and Google Fonts (`Inter`, `Cairo`).
2. Build `css/tokens.css`, `css/layout.css`, `css/components.css`, and `css/bidi.css` implementing light/dark themes and strict LTR math isolation.
3. Build `js/math-bidi.js` with:
   - `renderMathBlock(latex, container)`
   - `renderBilingualInline(text, isArabic)` (splits `$...$` into isolated `<bdi class="math-inline" dir="ltr">`)
   - `createBilingualBlock(obj, tag)` (respects global language mode `en` | `both` | `ar`)
4. Build `js/state.js` for `localStorage` persistence.

### Phase 2: Data Population (Ch. 2 & Ch. 3) + Bundle Script
1. Write `data/syllabus.json`, `data/ch2-limits.json`, and `data/ch3-matrices.json` containing **every rule, symbol, worked example, and verified exercise** listed in Sections 5 & 6.
2. Create `scripts/bundle-data.mjs` to emit `js/data-bundle.js` (`window.__EXAM_DATA__ = { syllabus, ch2, ch3 };`).
3. Create `js/data-loader.js` that tries `fetch()` first and falls back transparently to `window.__EXAM_DATA__` if opened via `file://`.
4. Write `docs/formula-cheatsheet.md` and `README.md`.

### Phase 3: Lesson Renderer, Practice Cards & Cheat Sheet Drawer
1. Implement `js/render-lesson.js` to render Symbol Strips, Rule Cards, Worked Example step chains, and Progressive-Reveal Practice Questions (solutions strictly hidden by default).
2. Implement `js/cheatsheet.js` (searchable slide-over formula reference drawer pulling rules directly from `ch2` & `ch3` data).
3. Wire hash routing (`#ch2-l1`, `#exam`, `#review`) and keyboard shortcuts (`ArrowLeft`/`ArrowRight` between lessons, `Escape` to close drawer) in `js/app.js`.

### Phase 4: Interactive Visualizers & Mock Exam Mode
1. Implement all 5 interactive visualizers in `js/visualizers.js` and mount them automatically when `lesson.visualizer` is present.
2. Implement `js/exam-mode.js` for randomized exam practice and weak-topic review filtering.

### Phase 5: Automated Verification & QA
1. Write and run `scripts/verify-content.mjs` (Node script) that checks:
   - Valid JSON syntax & required schema fields across all `data/*.json`.
   - Zero Eastern Arabic digits (`[\u0660-\u0669]`) anywhere in data.
   - Zero unmatched `$` delimiters in `en`/`ar` strings.
   - Every `math`, `formula`, and `answer` string compiles cleanly (balanced `{}` braces, valid KaTeX commands).
   - Programmatic arithmetic verification of all Ch. 3 matrix exercises (determinants, matrix multiplications, inverses, Cramer solutions) against stored JSON answers.
2. Run `node scripts/bundle-data.mjs` to ensure `js/data-bundle.js` is synchronized with `data/*.json`.

---

## 9. Definition of Done (Acceptance Checklist)

- [ ] Opens cleanly with zero console errors both via `http://localhost` and via direct `file://` double-click.
- [ ] All 9 lessons of Chapter 2 and all 8 lessons of Chapter 3 are populated with rules, symbols, worked examples, and textbook exercises.
- [ ] Every textbook typo listed in Section 6 is fixed and all exercise solutions match the verified ground truth.
- [ ] Every practice question hides its hint, step-by-step solution, and answer until the user clicks to reveal them.
- [ ] Switching between `EN`, `EN + AR`, and `AR` never flips math direction, never mirrors parentheses inside equations (e.g., `(x - 3)` always stays `(x - 3)`), and keeps all numerals in Western `0–9`.
- [ ] All 5 interactive visualizers respond smoothly to user interaction on both desktop and mobile viewports.
- [ ] Progress (`Got It` / `Review Later`), theme, and language mode persist across page reloads.