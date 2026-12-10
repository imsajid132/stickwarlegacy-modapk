/*
 * Screenshots ko site ke liye tayyar karta hai.
 *
 * Chalane ka tareeka:   npm run shots
 *
 * screenshots/ folder ki har tasveer ko do WebP file me badal deta hai —
 * 1200px (bade screen) aur 600px (phone) — aur public/screenshots/ me rakh
 * deta hai. Naam wahi rehta hai jo aapne rakha tha.
 *
 *   screenshots/menu-icon.jpg
 *     -> public/screenshots/menu-icon-1200.webp
 *     -> public/screenshots/menu-icon-600.webp
 *
 * Jo pehle se bani hui hain aur badli nahi, unhe chhod deta hai.
 */
import sharp from 'sharp';
import { readdir, mkdir, stat } from 'node:fs/promises';
import path from 'node:path';

const IN = 'screenshots';
const OUT = 'public/screenshots';
const SIZES = [1200, 600];
const PICS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.heic', '.gif']);

const age = async (f) => stat(f).then((s) => s.mtimeMs, () => 0);

await mkdir(OUT, { recursive: true });
const files = (await readdir(IN)).filter((f) => PICS.has(path.extname(f).toLowerCase()));

if (files.length === 0) {
  console.log(`\n  ${IN}/ folder khali hai. Screenshots wahan daal kar dobara chalayein.\n`);
  process.exit(0);
}

let made = 0, skipped = 0;
const ready = [];

for (const f of files.sort()) {
  const name = path.basename(f, path.extname(f));
  const src = path.join(IN, f);
  const srcAge = await age(src);
  const done = [];

  for (const w of SIZES) {
    const out = path.join(OUT, `${name}-${w}.webp`);
    if (await age(out) > srcAge) { skipped++; continue; }
    await sharp(src).resize({ width: w, withoutEnlargement: true })
      .webp({ quality: 86 }).toFile(out);
    done.push(w); made++;
  }

  const m = await sharp(src).metadata();
  ready.push({ name, size: `${m.width}x${m.height}`, done });
}

console.log('\n  Tayyar screenshots:\n');
for (const r of ready) {
  const note = r.done.length === 0 ? 'pehle se tha' : `nayi: ${r.done.join(', ')}`;
  console.log(`    ${r.name.padEnd(22)} ${r.size.padEnd(11)} ${note}`);
}
console.log(`\n  ${made} file banayi, ${skipped} pehle se theek thi.`);

// Jo convert to ho gaye par abhi kisi page pe lage nahi.
const pages = await readdir('src/pages');
let code = '';
for (const p of pages.filter((p) => p.endsWith('.astro'))) {
  code += await import('node:fs/promises').then((fs) => fs.readFile(path.join('src/pages', p), 'utf8'));
}
const unused = ready.filter((r) => !code.includes(`'${r.name}'`)).map((r) => r.name);

if (unused.length) {
  console.log('\n  Ye tayyar hain par abhi kisi page pe lage nahi:\n');
  unused.forEach((n) => console.log(`    ${n}`));
  console.log('\n  Inhe lagane ke liye screenshots/KAHAN-ADD-KARNA-HAI.md dekhein.\n');
} else {
  console.log('\n  Sab lage hue hain.\n');
}
