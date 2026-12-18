import { readdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import assert from 'node:assert/strict';
const files = readdirSync('dist/assets');
const assets = files
  .filter((f) => /\.(js|wasm|css)$/.test(f))
  .map((name) => {
    const bytes = readFileSync(`dist/assets/${name}`);
    return { name, bytes: bytes.length, gzipBytes: gzipSync(bytes).length };
  });
const wasm = assets.filter((f) => f.name.endsWith('.wasm'));
assert.equal(wasm.length, 1, 'One separately cached physics binary');
assert.equal(
  readFileSync(`dist/assets/${wasm[0].name}`).subarray(0, 4).toString('hex'),
  '0061736d',
);
const entry = assets.find((f) => /^index-.*\.js$/.test(f.name));
assert.ok(entry && entry.bytes < 300000, 'Entry JS budget: 300 KB');
const lazy = assets.filter((f) => f.name.endsWith('.js') && f !== entry);
assert.ok(lazy.reduce((n, f) => n + f.bytes, 0) < 1300000, '3D JavaScript budget: 1.3 MB');
assert.ok(wasm[0].bytes < 3300000, 'Physics binary budget: 3.3 MB');
assert.ok(existsSync('dist/Mayur_Saini_Resume.pdf'));
const html = readFileSync('dist/index.html', 'utf8');
for (const match of html.matchAll(/(?:src|href)="\.\/(assets\/[^\"]+)"/g))
  assert.ok(existsSync('dist/' + match[1]), `Asset exists: ${match[1]}`);
const report = {
  assets,
  totalCodeBytes: assets
    .filter((f) => /\.(js|wasm)$/.test(f.name))
    .reduce((n, f) => n + f.bytes, 0),
  totalCodeGzipBytes: assets
    .filter((f) => /\.(js|wasm)$/.test(f.name))
    .reduce((n, f) => n + f.gzipBytes, 0),
  note: 'Build artifact sizes; gzip assumes hosting compression, not a measured network benchmark.',
};
writeFileSync('BUNDLE_REPORT.json', JSON.stringify(report, null, 2) + '\n');
console.log(JSON.stringify(report, null, 2));
console.log('Production asset checks passed.');
