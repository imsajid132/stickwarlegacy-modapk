// Proves the English pages still render exactly as they did before the
// translation work started. Whitespace is normalised, because moving copy
// from markup into a data file changes indentation and nothing else.
//
//   node scripts/en-unchanged.mjs [--update]
//
// --update re-takes the snapshot, for when an English change is intended.

import { readFileSync, existsSync, cpSync, rmSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const BASE = '/private/tmp/claude-501/s/147706871108/scratchpad/en-baseline';
const DIST = 'dist';

if (process.argv.includes('--update')) {
  rmSync(BASE, { recursive: true, force: true });
  cpSync(DIST, BASE, { recursive: true });
  console.log('snapshot dobara le liya');
  process.exit(0);
}

const pages = [];
(function walk(dir) {
  for (const e of readdirSync(dir)) {
    const f = join(dir, e);
    if (statSync(f).isDirectory()) walk(f);
    else if (e === 'index.html') {
      const rel = relative(BASE, f);
      // Only the English tree: the translated pages are expected to change.
      if (!rel.startsWith('id/')) pages.push(rel);
    }
  }
})(BASE);

// Astro derives its scoped-style hash from a component's path, so moving a
// page renames every data-astro-cid-* without changing a thing a reader sees.
// Those names are normalised away, and so are the content hashes in asset
// filenames, which move whenever the CSS does.
const flat = (s) =>
  s
    .replace(/data-astro-cid-[a-z0-9]+/g, 'data-astro-cid-X')
    .replace(/\/_astro\/([A-Za-z0-9_-]+)\.[A-Za-z0-9_-]{8}\.(css|js)/g, '/_astro/$1.X.$2')
    .replace(/\s+/g, ' ')
    .trim();
let bad = 0;

for (const rel of pages) {
  const now = join(DIST, rel);
  if (!existsSync(now)) {
    console.log(`  GAYAB   /${rel.replace(/index\.html$/, '')}`);
    bad++;
    continue;
  }
  if (flat(readFileSync(join(BASE, rel), 'utf8')) !== flat(readFileSync(now, 'utf8'))) {
    console.log(`  BADAL GAYA  /${rel.replace(/index\.html$/, '')}`);
    bad++;
  }
}

console.log(
  bad === 0
    ? `  angrezi ke saare ${pages.length} pages waise ke waise hain`
    : `  ${bad} / ${pages.length} pages badal gaye`,
);
process.exit(bad ? 1 : 0);
