// Baixa Fraunces e Atkinson Hyperlegible Next do Google Fonts e gera fonts.css local.
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const OUT_DIR = process.argv[2]; // pasta css/ do site
const FONTS_DIR = path.join(OUT_DIR, 'fonts');

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36';
const CSS_URL = 'https://fonts.googleapis.com/css2'
  + '?family=Fraunces:opsz,wght@9..144,400..600'
  + '&family=Atkinson+Hyperlegible+Next:ital,wght@0,400..700;1,400..700'
  + '&display=swap';

const KEEP = new Set(['latin', 'latin-ext']); // subsets suficientes para pt-BR

function slug(family, subset, style, idx) {
  return family.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + subset + '-' + style + (idx ? '-' + idx : '') + '.woff2';
}

const css = await (await fetch(CSS_URL, { headers: { 'User-Agent': UA } })).text();

await mkdir(FONTS_DIR, { recursive: true });

// Divide em blocos @font-face, cada um precedido por um comentário /* subset */
const blocks = css.split('/*').slice(1); // cada item: " subset */ @font-face {...}"
let out = '/* Fontes auto-hospedadas (Google Fonts, licença OFL). Gerado por baixar-fontes.mjs. */\n\n';
let count = 0;

for (const b of blocks) {
  const subset = b.slice(0, b.indexOf('*/')).trim();
  if (!KEEP.has(subset)) continue;
  const face = '@font-face' + b.split('@font-face').slice(1).join('@font-face');
  if (!face.includes('@font-face')) continue;

  const famMatch = face.match(/font-family:\s*'([^']+)'/);
  const styleMatch = face.match(/font-style:\s*(\w+)/);
  const urlMatch = face.match(/url\(([^)]+)\)\s*format\('woff2'\)/);
  if (!famMatch || !urlMatch) continue;
  const family = famMatch[1];
  const style = styleMatch ? styleMatch[1] : 'normal';
  const url = urlMatch[1].replace(/['"]/g, '');

  const fname = slug(family, subset, style, ++count);
  const buf = Buffer.from(await (await fetch(url, { headers: { 'User-Agent': UA } })).arrayBuffer());
  await writeFile(path.join(FONTS_DIR, fname), buf);

  // Reescreve o bloco apontando para o arquivo local
  const localFace = face
    .slice(0, face.indexOf('}') + 1)
    .replace(/url\([^)]+\)\s*format\('woff2'\)/, `url('fonts/${fname}') format('woff2')`)
    .trim();
  out += `/* ${family} — ${subset} ${style} */\n${localFace}\n\n`;
  console.log('ok', fname, buf.length, 'bytes');
}

await writeFile(path.join(OUT_DIR, 'fonts.css'), out, 'utf8');
console.log('fonts.css escrito com', count, 'faces');
