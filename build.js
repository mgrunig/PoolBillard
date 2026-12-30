// Erzeugt "Pool Billard.html": das ganze Spiel in einer Datei, ohne Internet lauffähig.
// Aufruf: node build.js
const fs = require('fs');
const path = require('path');
const lib = f => fs.readFileSync(path.join(__dirname, 'lib', f));

let html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
function replace(pattern, text) {
  const hits = html.match(new RegExp(pattern.source, 'g')) || [];
  if (hits.length !== 1) throw new Error(`${pattern} wurde ${hits.length} mal gefunden, erwartet: 1`);
  html = html.replace(pattern, () => text);
}

const font = (name, weight, file) =>
  `@font-face{font-family:'${name}';font-weight:${weight};src:url(data:font/woff2;base64,${lib(file).toString('base64')}) format('woff2')}`;
const fonts = [
  font('Alfa Slab One', 400, 'alfa-slab-one-latin-400-normal.woff2'),
  font('Barlow', 500, 'barlow-latin-500-normal.woff2'),
  font('Barlow', 700, 'barlow-latin-700-normal.woff2'),
].join('\n');

replace(/<link rel="stylesheet" href="https:\/\/fonts[^>]*>/,
  `<style>/* Schriften Alfa Slab One und Barlow: SIL Open Font License 1.1 */\n${fonts}</style>`);
replace(/<script src="https:\/\/cdnjs[^>]*><\/script>/,
  `<script>/* three.js r128, MIT Lizenz, threejs.org */\n${lib('three.min.js')}\n</script>`);
replace(/<meta name="claude:search"[^>]*>\r?\n/, '');
replace(/Die 3D Bibliothek konnte nicht geladen werden\. Bitte prüfe die Internetverbindung und lade die Seite neu\./,
  'Die Datei ist unvollständig. Bitte kopiere sie erneut.');

fs.writeFileSync(path.join(__dirname, 'Pool Billard.html'), html);
console.log(`Pool Billard.html erstellt (${Math.round(html.length / 1024)} KB)`);
