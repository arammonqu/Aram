import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const appRoot = path.resolve(__dirname, '..');

const jsonFiles = [
  { key: 'questions', rel: 'data/questions.json' },
  { key: 'threatsControls', rel: 'data/threats-controls.json' },
  { key: 'flashcards', rel: 'data/flashcards.json' },
  { key: 'orgCharts', rel: 'data/org-charts.json' }
];

const arJsonFiles = [
  { key: 'questions', rel: 'data/i18n/ar-questions.json' },
  { key: 'threatsControls', rel: 'data/i18n/ar-threats-controls.json' },
  { key: 'flashcards', rel: 'data/i18n/ar-flashcards.json' },
  { key: 'orgCharts', rel: 'data/i18n/ar-org-charts.json' }
];

const mdFiles = [
  { key: 'ch12', rel: 'content/ch12-revenue-cycle.md' },
  { key: 'ch13', rel: 'content/ch13-expenditure-cycle.md' },
  { key: 'comparison', rel: 'content/cycle-comparison.md' }
];

const arMdFiles = [
  { key: 'ch12', rel: 'content/ar/ch12-revenue-cycle.md' },
  { key: 'ch13', rel: 'content/ar/ch13-expenditure-cycle.md' },
  { key: 'comparison', rel: 'content/ar/cycle-comparison.md' }
];

const bundle = {
  generatedAt: new Date().toISOString(),
  data: {},
  ar: {},
  content: {},
  contentAr: {}
};

for (const item of jsonFiles) {
  bundle.data[item.key] = JSON.parse(fs.readFileSync(path.join(appRoot, item.rel), 'utf8'));
}
for (const item of arJsonFiles) {
  bundle.ar[item.key] = JSON.parse(fs.readFileSync(path.join(appRoot, item.rel), 'utf8'));
}
for (const item of mdFiles) {
  bundle.content[item.key] = fs.readFileSync(path.join(appRoot, item.rel), 'utf8');
}
for (const item of arMdFiles) {
  bundle.contentAr[item.key] = fs.readFileSync(path.join(appRoot, item.rel), 'utf8');
}

const outPath = path.join(appRoot, 'data/offline-bundle.js');
const output = `/* Auto-generated offline fallback bundle (EN + AR) for zero-server file:// usage.\n * Regenerate via: node scripts/build-offline-bundle.mjs\n */\nwindow.__AIS_DATA__ = ${JSON.stringify(bundle, null, 2)};\n`;

fs.writeFileSync(outPath, output, 'utf8');
console.log(`Generated ${outPath} (${(Buffer.byteLength(output, 'utf8') / 1024).toFixed(1)} KB)`);
console.log(`  EN Questions: ${bundle.data.questions.questions.length} | AR Questions: ${Object.keys(bundle.ar.questions).length}`);
console.log(`  EN Flashcards: ${bundle.data.flashcards.cards.length} | AR Flashcards: ${Object.keys(bundle.ar.flashcards).length}`);
console.log(`  Threat Activities: ${bundle.data.threatsControls.activities.length} | AR Threat Items: ${Object.keys(bundle.ar.threatsControls.items).length}`);
console.log(`  SoD Scenarios: ${bundle.data.orgCharts.sodScenarios.length} | AR SoD: ${Object.keys(bundle.ar.orgCharts.sodScenarios).length}`);
