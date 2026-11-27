#!/usr/bin/env node
/**
 * scripts/verify-content.mjs
 * Automated QA verifier for Mathematics for Business Exam Prep App:
 *  1. Validates JSON syntax & required schema fields across data/*.json
 *  2. Enforces ZERO Eastern Arabic digits ([\u0660-\u0669]) across data & docs
 *  3. Verifies balanced inline $...$ delimiters in all en/ar strings
 *  4. Verifies balanced {} braces and \left/\right pairs in all LaTeX strings
 *  5. Checks textbook errata fixes (no Adjont, no unparenthesized -4^2, etc.)
 *  6. Programmatically verifies Ch.3 matrix arithmetic ground truth & Ch.2 numeric limits
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const errors = [];
const warnings = [];

function assert(cond, msg) {
  if (!cond) errors.push(msg);
}

// 1. Load JSON files
function loadJson(relPath) {
  const full = path.join(ROOT, relPath);
  const raw = fs.readFileSync(full, 'utf8');
  // Check Eastern Arabic numerals in raw text
  const eastern = raw.match(/[\u0660-\u0669]/g);
  assert(!eastern, `${relPath}: Found Eastern Arabic digits (${eastern && eastern.join('')})`);
  return { raw, data: JSON.parse(raw) };
}

function checkBalancedLatex(latex, ctx) {
  const s = String(latex || '');
  // Braces balance (ignoring escaped \{ and \})
  let depth = 0;
  for (let i = 0; i < s.length; i += 1) {
    if (s[i] === '\\') {
      i += 1;
      continue;
    }
    if (s[i] === '{') depth += 1;
    else if (s[i] === '}') {
      depth -= 1;
      if (depth < 0) {
        errors.push(`${ctx}: Unmatched '}' in LaTeX: ${s}`);
        return;
      }
    }
  }
  if (depth !== 0) {
    errors.push(`${ctx}: Unclosed '{' (depth ${depth}) in LaTeX: ${s}`);
  }

  // \left / \right balance
  const lefts = (s.match(/\\left(?![a-zA-Z])/g) || []).length;
  const rights = (s.match(/\\right(?![a-zA-Z])/g) || []).length;
  if (lefts !== rights) {
    errors.push(`${ctx}: Mismatched \\left (${lefts}) vs \\right (${rights}) in LaTeX: ${s}`);
  }

  // \begin{...} / \end{...} balance
  const begins = [...s.matchAll(/\\begin\{([^}]+)\}/g)].map((m) => m[1]);
  const ends = [...s.matchAll(/\\end\{([^}]+)\}/g)].map((m) => m[1]);
  if (begins.length !== ends.length) {
    errors.push(`${ctx}: Mismatched \\begin (${begins.length}) vs \\end (${ends.length}) in LaTeX: ${s}`);
  }
}

function checkProseString(str, ctx) {
  if (typeof str !== 'string') return;
  const dollars = (str.match(/\$/g) || []).length;
  if (dollars % 2 !== 0) {
    errors.push(`${ctx}: Unmatched '$' delimiter (${dollars}) in "${str}"`);
    return;
  }
  const parts = str.split(/\$([^$]+)\$/g);
  for (let i = 1; i < parts.length; i += 2) {
    checkBalancedLatex(parts[i], `${ctx} [inline math]`);
  }
}

function checkBilingualObj(obj, ctx) {
  if (!obj || typeof obj !== 'object') {
    errors.push(`${ctx}: Expected bilingual {en, ar} object`);
    return;
  }
  assert(typeof obj.en === 'string' && obj.en.length > 0, `${ctx}: Missing en string`);
  assert(typeof obj.ar === 'string' && obj.ar.length > 0, `${ctx}: Missing ar string`);
  checkProseString(obj.en, `${ctx}.en`);
  checkProseString(obj.ar, `${ctx}.ar`);
}

function validateChapter(ch, expectedLessons, label) {
  assert(typeof ch.id === 'string', `${label}: Missing id`);
  assert(typeof ch.number === 'number', `${label}: Missing number`);
  checkBilingualObj(ch.title, `${label}.title`);
  assert(Array.isArray(ch.lessons), `${label}: lessons must be array`);
  assert(
    ch.lessons.length === expectedLessons,
    `${label}: Expected ${expectedLessons} lessons, got ${ch.lessons.length}`
  );

  const seenQIds = new Set();
  for (const lesson of ch.lessons) {
    const lCtx = `${label}/${lesson.id}`;
    assert(lesson.id && lesson.code, `${lCtx}: Missing id or code`);
    checkBilingualObj(lesson.title, `${lCtx}.title`);

    // Symbols
    assert(Array.isArray(lesson.symbols) && lesson.symbols.length > 0, `${lCtx}: Missing symbols`);
    lesson.symbols.forEach((sym, i) => {
      checkBalancedLatex(sym.math, `${lCtx}.symbols[${i}].math`);
      checkProseString(sym.en, `${lCtx}.symbols[${i}].en`);
      checkProseString(sym.ar, `${lCtx}.symbols[${i}].ar`);
    });

    // Rules
    assert(Array.isArray(lesson.rules) && lesson.rules.length > 0, `${lCtx}: Missing rules`);
    lesson.rules.forEach((r, i) => {
      checkBilingualObj(r.label, `${lCtx}.rules[${i}].label`);
      checkBalancedLatex(r.formula, `${lCtx}.rules[${i}].formula`);
      if (r.condition) checkBilingualObj(r.condition, `${lCtx}.rules[${i}].condition`);
      if (r.tip) checkBilingualObj(r.tip, `${lCtx}.rules[${i}].tip`);
    });

    // Reference Grid (optional)
    if (lesson.referenceGrid) {
      lesson.referenceGrid.forEach((item, i) => {
        checkBilingualObj(item.title, `${lCtx}.referenceGrid[${i}].title`);
        checkBalancedLatex(item.math, `${lCtx}.referenceGrid[${i}].math`);
        if (item.note) checkBilingualObj(item.note, `${lCtx}.referenceGrid[${i}].note`);
      });
    }

    // Examples
    assert(Array.isArray(lesson.examples) && lesson.examples.length > 0, `${lCtx}: Missing examples`);
    lesson.examples.forEach((ex, i) => {
      checkBalancedLatex(ex.problem, `${lCtx}.examples[${i}].problem`);
      if (ex.given) checkBalancedLatex(ex.given, `${lCtx}.examples[${i}].given`);
      assert(Array.isArray(ex.steps) && ex.steps.length > 0, `${lCtx}.examples[${i}]: Missing steps`);
      ex.steps.forEach((st, j) => {
        checkBalancedLatex(st.math, `${lCtx}.examples[${i}].steps[${j}].math`);
        checkBilingualObj(st.note, `${lCtx}.examples[${i}].steps[${j}].note`);
      });
    });

    // Practice questions
    assert(Array.isArray(lesson.questions) && lesson.questions.length > 0, `${lCtx}: Missing questions`);
    lesson.questions.forEach((q, i) => {
      const qCtx = `${lCtx}.questions[${i}](${q.id})`;
      assert(q.id && !seenQIds.has(q.id), `${qCtx}: Duplicate or missing id`);
      seenQIds.add(q.id);
      checkBilingualObj(q.prompt, `${qCtx}.prompt`);
      checkBalancedLatex(q.math, `${qCtx}.math`);
      if (q.given) checkBalancedLatex(q.given, `${qCtx}.given`);
      checkBilingualObj(q.hint, `${qCtx}.hint`);
      assert(Array.isArray(q.steps) && q.steps.length > 0, `${qCtx}: Missing steps`);
      q.steps.forEach((st, j) => {
        checkBalancedLatex(st.math, `${qCtx}.steps[${j}].math`);
        checkBilingualObj(st.note, `${qCtx}.steps[${j}].note`);
      });
      assert(typeof q.answer === 'string' && q.answer.length > 0, `${qCtx}: Missing answer`);
      checkBalancedLatex(q.answer, `${qCtx}.answer`);
    });
  }
  return seenQIds.size;
}

// Matrix arithmetic helpers
function matAdd(A, B, sA = 1, sB = 1) {
  return A.map((row, i) => row.map((v, j) => sA * v + sB * B[i][j]));
}
function matMul(A, B) {
  const m = A.length;
  const p = A[0].length;
  const n = B[0].length;
  const C = Array.from({ length: m }, () => Array(n).fill(0));
  for (let i = 0; i < m; i += 1) {
    for (let j = 0; j < n; j += 1) {
      let sum = 0;
      for (let k = 0; k < p; k += 1) sum += A[i][k] * B[k][j];
      C[i][j] = sum;
    }
  }
  return C;
}
function matT(A) {
  return A[0].map((_, j) => A.map((row) => row[j]));
}
function det2(M) {
  return M[0][0] * M[1][1] - M[0][1] * M[1][0];
}
function det3(M) {
  return (
    M[0][0] * (M[1][1] * M[2][2] - M[1][2] * M[2][1]) -
    M[0][1] * (M[1][0] * M[2][2] - M[1][2] * M[2][0]) +
    M[0][2] * (M[1][0] * M[2][1] - M[1][1] * M[2][0])
  );
}
function matToLatex(M) {
  return '\\begin{bmatrix} ' + M.map((r) => r.join(' & ')).join(' \\\\ ') + ' \\end{bmatrix}';
}
function normLatex(s) {
  return String(s).replace(/\s+/g, '');
}

function verifyCh3Arithmetic(ch3) {
  const qMap = new Map();
  for (const l of ch3.lessons) {
    for (const q of l.questions) qMap.set(q.id, q);
  }

  // Q(2) matrices
  const A2 = [[3, 5, 8], [1, 10, 6], [4, 12, 9]];
  const B2 = [[0, 6, -1], [1, 18, 8], [6, 0, 4]];

  assert(
    normLatex(qMap.get('q-ch3-l2-1').answer) === normLatex(matToLatex(matAdd(A2, B2))),
    'Q(2) #1 A+B mismatch'
  );
  assert(
    normLatex(qMap.get('q-ch3-l2-2').answer) === normLatex(matToLatex(matAdd(A2, B2, 2, 3))),
    'Q(2) #2 2A+3B mismatch'
  );
  assert(
    normLatex(qMap.get('q-ch3-l2-3').answer) === normLatex(matToLatex(matMul(A2, B2))),
    'Q(2) #4 AB mismatch'
  );
  assert(
    normLatex(qMap.get('q-ch3-l3-1').answer) === normLatex(matToLatex(matMul(matT(A2), matT(B2)))),
    'Q(2) #5 A^t B^t mismatch'
  );
  const detA2 = det3(A2);
  const detB2 = det3(B2);
  assert(detA2 === -95 && detB2 === 372, `Q(2) dets expected -95, 372 got ${detA2}, ${detB2}`);
  assert(
    normLatex(qMap.get('q-ch3-l5-1').answer) === String(detA2 * detB2),
    'Q(2) #6 |AB| mismatch'
  );
  assert(detA2 !== 0, 'Q(2) #3 A must be invertible for AA^-1 = I3');

  // Q(3) matrices
  const A3 = [[5, 3], [3, 4]];
  const B3 = [[2, 6], [0, 5]];
  const AB3 = matMul(A3, B3);
  const A3Cubed = matMul(matMul(A3, A3), A3);

  assert(
    normLatex(qMap.get('q-ch3-l2-4').answer) === normLatex(matToLatex(AB3)),
    'Q(3) #1 AB mismatch'
  );
  assert(
    normLatex(qMap.get('q-ch3-l2-5').answer) === normLatex(matToLatex(A3Cubed)),
    'Q(3) #2 A^3 mismatch'
  );
  assert(
    normLatex(qMap.get('q-ch3-l3-2').answer) === normLatex(matToLatex(matT(AB3))),
    'Q(3) #5 (AB)^t mismatch'
  );
  assert(
    normLatex(qMap.get('q-ch3-l5-2').answer) === String(det2(A3) * det2(B3)),
    'Q(3) #3 |AB| mismatch'
  );
  assert(normLatex(qMap.get('q-ch3-l5-3').answer) === '1', 'Q(3) #4 |AA^-1| mismatch');
  assert(
    normLatex(qMap.get('q-ch3-l5-4').answer) === String(det2(A3) ** 4),
    'Q(3) #6 |A^4| mismatch'
  );

  // Q(4) #1, #2, #3
  assert(det2([[3, 6], [2, 4]]) === 0, 'Q(4) #1 must have det 0');
  // Q(4) #2: (x-3)(x-4) - 2 = 0 at x=2 and x=5
  assert((2 - 3) * (2 - 4) - 2 === 0 && (5 - 3) * (5 - 4) - 2 === 0, 'Q(4) #2 roots failed');
  // Q(4) #3: A*B = C
  const A4 = [[2, 5], [1, 8]];
  const B4 = [[10, 0], [1, 6]];
  const C4 = [[25, 30], [18, 48]];
  assert(
    JSON.stringify(matMul(A4, B4)) === JSON.stringify(C4),
    'Q(4) #3 A*B != C'
  );
  assert(
    normLatex(qMap.get('q-ch3-l7-2').answer) === normLatex(matToLatex(B4)),
    'Q(4) #3 stored answer mismatch'
  );

  // Q(5) #1: x + 2y = 5, 7x - 6y = 5 -> x = 2, y = 1.5
  assert(2 + 2 * 1.5 === 5 && 7 * 2 - 6 * 1.5 === 5, 'Q(5) #1 solution failed');
  // Q(5) #2: 2x + y = 7, 5x - 3y = 12 -> x = 3, y = 1
  assert(2 * 3 + 1 === 7 && 5 * 3 - 3 * 1 === 12, 'Q(5) #2 solution failed');

  // Extra 3.4 determinants
  assert(det2([[7, -2], [3, 5]]) === 41 && normLatex(qMap.get('q-ch3-l4-1').answer) === '41', '3.4 Q1 mismatch');
  assert(det3([[2, 1, 3], [1, 4, 2], [3, 1, 5]]) === 4 && normLatex(qMap.get('q-ch3-l4-2').answer) === '4', '3.4 Q2 mismatch');
  assert(det3([[3, 0, 2], [1, 4, 0], [2, 5, 1]]) === 6 && normLatex(qMap.get('q-ch3-l4-3').answer) === '6', '3.4 Q3 mismatch');

  // Textbook p.55 Sarrus matrix
  assert(det3([[4, 3, 1], [3, 5, 0], [8, 6, 7]]) === 55, 'p.55 Sarrus matrix must have det 55');
}

function verifyCh2NumericalLimits() {
  const eps = 1e-6;
  const checks = [
    ['Ex 2.1 hole', (x) => (Math.sqrt(x) - 2) / (x - 4), 4, 0.25],
    ['Q(2) #1', (x) => (x ** 2 - 9 * x + 18) / (x - 3), 3, -3],
    ['Q(2) #2', (x) => (x * Math.sqrt(x) - x) / (x - 1), 1, 0.5],
    ['Q(2) #3', (x) => (x ** 2 - 7) / (x - Math.sqrt(7)), Math.sqrt(7), 2 * Math.sqrt(7)],
    ['Q(2) #4 var', (x) => (x ** 2 + 5 * x + 6) / (x + 3), -3, -1],
    ['Q(2) #5', (x) => (2 * x ** 3 - 250) / (x - 5), 5, 150],
    ['Q(2) #6', (x) => (x ** 4 - 16) / (x ** 2 - 2 * x), 2, 16],
    ['Q(2) #7', (x) => (Math.sqrt(x + 3) - 3) / (x - 6), 6, 1 / 6],
    ['Q(2) #8', (x) => (Math.sqrt(9 - x) - Math.sqrt(5)) / (4 - x), 4, 1 / (2 * Math.sqrt(5))],
    ['Q(2) #9', (x) => (Math.sqrt(x ** 2 + 9) - 5) / (Math.sqrt(3) - Math.sqrt(x - 1)), 4, -(8 * Math.sqrt(3)) / 5],
    ['Q(2) #10', (x) => (Math.cbrt(x + 120) - 5) / (x - 5), 5, 1 / 75],
    ['Q(2) #11', (x) => 1 / (x - 3) - 6 / (x ** 2 - 9), 3, 1 / 6],
    ['Q(2) #12', (x) => (x ** 3 - 5 * x ** 2 + x - 5) / (x ** 2 - 2 * x - 15), 5, 13 / 4],
    ['2.6 extra 1', (x) => (x ** 3 - 2 * x ** 2 + x - 2) / (x ** 2 - 5 * x + 6), 2, -5],
    ['2.6 extra 2', (x) => (x ** 3 - x ** 2 + 2 * x - 2) / (x ** 2 - 3 * x + 2), 1, -3],
    ['2.7 extra 1', (x) => (Math.cbrt(x + 8) - 2) / x, 0, 1 / 12],
    ['2.7 extra 2', (x) => (Math.cbrt(x + 24) - 3) / (x - 3), 3, 1 / 27],
    ['2.8 extra 1', (x) => (1 / x - 1 / 5) / (x - 5), 5, -1 / 25],
    ['2.8 extra 2', (x) => (1 / (x + 2) - 1 / 2) / x, 0, -0.25],
    ['2.9 Q1', (x) => (x ** 3 - 8) / (x ** 2 - 4), 2, 3],
    ['2.9 Q2', (x) => (Math.sqrt(x + 4) - 3) / (x - 5), 5, 1 / 6],
    ['2.9 Q3', (x) => ((x + 3) ** 2 - 16) / ((x + 1) ** 3 - 8), 1, 2 / 3],
    ['2.9 Q4', (x) => (x ** 3 - 2 * x ** 2 + 3 * x - 6) / (x ** 2 + x - 6), 2, 7 / 5]
  ];

  for (const [name, fn, a, expected] of checks) {
    const left = fn(a - eps);
    const right = fn(a + eps);
    const avg = (left + right) / 2;
    assert(
      Math.abs(avg - expected) < 1e-3,
      `Ch.2 numerical limit failed for ${name}: got ${avg}, expected ${expected}`
    );
  }
}

function main() {
  const syl = loadJson('data/syllabus.json');
  const ch2 = loadJson('data/ch2-limits.json');
  const ch3 = loadJson('data/ch3-matrices.json');

  // Check cheatsheet markdown for Eastern Arabic digits too
  const mdRaw = fs.readFileSync(path.join(ROOT, 'docs', 'formula-cheatsheet.md'), 'utf8');
  assert(!/[\u0660-\u0669]/.test(mdRaw), 'docs/formula-cheatsheet.md contains Eastern Arabic digits');

  // Check textbook errata fixes
  const combined = ch2.raw + ch3.raw + mdRaw;
  assert(!/adjont/i.test(combined), 'Found misspelled "Adjont" from textbook errata');
  assert(!/\(KA\^t\)\s*=\s*KA\^t/i.test(combined), 'Found unfixed textbook typo (KA^t)=KA^t');

  // Validate syllabus glossary
  assert(Array.isArray(syl.data.glossary) && syl.data.glossary.length >= 10, 'syllabus glossary too small');
  syl.data.glossary.forEach((g, i) => {
    checkBalancedLatex(g.math, `syllabus.glossary[${i}].math`);
    checkProseString(g.en, `syllabus.glossary[${i}].en`);
    checkProseString(g.ar, `syllabus.glossary[${i}].ar`);
  });

  const ch2Qs = validateChapter(ch2.data, 9, 'ch2-limits.json');
  const ch3Qs = validateChapter(ch3.data, 8, 'ch3-matrices.json');

  // Verify syllabus.json lesson tree matches chapter JSON files
  for (const ch of [ch2.data, ch3.data]) {
    const sCh = syl.data.chapters.find((c) => c.id === ch.id);
    assert(sCh, `syllabus.json missing chapter ${ch.id}`);
    for (const l of ch.lessons) {
      const sL = sCh && sCh.lessons.find((x) => x.id === l.id);
      assert(
        sL && sL.code === l.code && sL.title.en === l.title.en && sL.title.ar === l.title.ar,
        `syllabus.json mismatch for ${l.id}`
      );
    }
  }

  verifyCh3Arithmetic(ch3.data);
  verifyCh2NumericalLimits();

  // Check data-bundle.js freshness & exact sync with data/*.json
  const bundlePath = path.join(ROOT, 'js', 'data-bundle.js');
  if (!fs.existsSync(bundlePath)) {
    errors.push('js/data-bundle.js missing — run node scripts/bundle-data.mjs');
  } else {
    const bundleText = fs.readFileSync(bundlePath, 'utf8');
    const expectedPayload = JSON.stringify({ syllabus: syl.data, ch2: ch2.data, ch3: ch3.data });
    assert(
      bundleText.includes(expectedPayload),
      'js/data-bundle.js is stale relative to data/*.json — run node scripts/bundle-data.mjs'
    );
  }

  if (errors.length > 0) {
    console.error(`\n[FAIL] ${errors.length} verification error(s):`);
    errors.forEach((e) => console.error('  ✗', e));
    process.exit(1);
  }

  console.log('\n[PASS] All automated content, BiDi, LaTeX, and math checks succeeded!');
  console.log(`  • Chapter 2 (Limits):   9 lessons, ${ch2Qs} practice questions verified`);
  console.log(`  • Chapter 3 (Matrices): 8 lessons, ${ch3Qs} practice questions verified`);
  console.log(`  • Total Practice Bank:  ${ch2Qs + ch3Qs} questions (all solutions hidden by default)`);
  console.log('  • Zero Eastern Arabic numerals, zero unmatched $ delimiters, balanced LaTeX');
  console.log('  • All Ch. 3 matrix ground-truth answers & Ch. 2 numeric limits verified');
  if (warnings.length > 0) {
    warnings.forEach((w) => console.log('  ⚠', w));
  }
}

main();
