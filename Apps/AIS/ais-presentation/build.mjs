import fs from 'fs';
import path from 'path';
import vm from 'vm';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const srcDir = path.join(__dirname, 'src');
const outFile = path.join(__dirname, 'index.html');

const template = fs.readFileSync(path.join(srcDir, 'template.html'), 'utf8');
const css = fs.readFileSync(path.join(srcDir, 'styles.css'), 'utf8');

const jsFiles = [
  'data-part0-1.js',
  'data-part2.js',
  'data-part3.js',
  'diagrams.js',
  'app.js',
];

const jsChunks = jsFiles.map((file) => {
  const fullPath = path.join(srcDir, file);
  const code = fs.readFileSync(fullPath, 'utf8');
  // Validate syntax of each JS module independently before bundling
  try {
    new vm.Script(code, { filename: file });
  } catch (err) {
    console.error(`Syntax error in ${file}:`, err.message);
    process.exit(1);
  }
  return `/* ===== ${file} ===== */\n${code}`;
});

const combinedJs = `(function() {\n'use strict';\n${jsChunks.join('\n\n')}\n})();`;

// Validate combined JS bundle syntax
try {
  new vm.Script(combinedJs, { filename: 'bundle.js' });
} catch (err) {
  console.error('Syntax error in combined JS bundle:', err.message);
  process.exit(1);
}

// Guard against accidental </script> sequence inside JS strings
if (combinedJs.includes('</script>')) {
  console.error('ERROR: Found literal </script> inside JS bundle!');
  process.exit(1);
}

const html = template
  .replace('/*__INLINE_CSS__*/', css)
  .replace('/*__INLINE_JS__*/', combinedJs);

fs.writeFileSync(outFile, html, 'utf8');
const kb = (Buffer.byteLength(html, 'utf8') / 1024).toFixed(1);
console.log(`Built standalone presentation: ${outFile} (${kb} KB)`);
