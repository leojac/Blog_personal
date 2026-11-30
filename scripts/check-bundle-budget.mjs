// Presupuesto de bundle: inspecciona dist/ y falla si algo se pasa de los límites.
// Ajusta los límites a tu proyecto, pero no los subas para esconder una regresión.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { extname, join, relative } from 'node:path';
import { gzipSync } from 'node:zlib';

const DIST = 'dist';
const REQUIRED = ['index.html', 'health/index.html', '404.html'];

const KB = 1024;
const RAW_LIMITS = {
  js: 500 * KB,
  css: 100 * KB,
  html: 100 * KB,
  image: 200 * KB,
  font: 150 * KB,
};
const GZIP_TOTAL_LIMITS = { js: 150 * KB, css: 30 * KB, html: 120 * KB };

const IMAGE_EXT = new Set(['.png', '.jpg', '.jpeg', '.webp', '.avif', '.gif']);
const FONT_EXT = new Set(['.woff', '.woff2', '.ttf', '.otf']);

function kindOf(file) {
  const ext = extname(file).toLowerCase();
  if (ext === '.js' || ext === '.mjs') return 'js';
  if (ext === '.css') return 'css';
  if (ext === '.html') return 'html';
  if (IMAGE_EXT.has(ext)) return 'image';
  if (FONT_EXT.has(ext)) return 'font';
  return null;
}

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
}

const fmt = (bytes) => `${(bytes / KB).toFixed(1)} KB`;
const failures = [];

if (!existsSync(DIST)) {
  console.error(`No existe ${DIST}/. Ejecuta "npm run build" primero.`);
  process.exit(1);
}

for (const file of REQUIRED) {
  if (!existsSync(join(DIST, file))) failures.push(`Falta el archivo obligatorio: ${file}`);
}

const gzipTotals = { js: 0, css: 0, html: 0 };
const rawTotals = { js: 0, css: 0, html: 0, image: 0, font: 0 };

for (const file of walk(DIST)) {
  const kind = kindOf(file);
  if (!kind) continue;
  const content = readFileSync(file);
  const raw = content.byteLength;
  rawTotals[kind] += raw;
  if (kind in gzipTotals) gzipTotals[kind] += gzipSync(content).byteLength;
  if (raw > RAW_LIMITS[kind]) {
    failures.push(`${relative(DIST, file)} pesa ${fmt(raw)} (límite ${fmt(RAW_LIMITS[kind])})`);
  }
}

for (const [kind, limit] of Object.entries(GZIP_TOTAL_LIMITS)) {
  if (gzipTotals[kind] > limit) {
    failures.push(`gzip total de ${kind}: ${fmt(gzipTotals[kind])} (límite ${fmt(limit)})`);
  }
}

console.log('Presupuesto de bundle');
for (const [kind, raw] of Object.entries(rawTotals)) {
  const gz = kind in gzipTotals ? ` · gzip ${fmt(gzipTotals[kind])}` : '';
  console.log(`  ${kind.padEnd(6)} raw ${fmt(raw)}${gz}`);
}

if (failures.length > 0) {
  console.error('\nPresupuesto excedido:');
  for (const message of failures) console.error(`  - ${message}`);
  process.exit(1);
}
console.log('\nOK: dentro del presupuesto.');
