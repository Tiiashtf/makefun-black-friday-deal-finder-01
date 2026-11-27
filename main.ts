// DealLens — a Black Friday deal finder for make.fun's
// black-friday-deal-finder-01 bounty (Node 22, standard library only).
//
// The site is app/: plain static files a browser opens with no build step
// and no network request (ES modules, CSS, data in data.js). This program
// hands it in: it copies app/ and screenshots/ from beside this file to
// /output and writes /output/dossier.json, the summary the judge reads
// (screenshots, first-load files and bytes, and the site's source), with the
// vendored make.fun library. Leave vendor/makefun-frontend.ts as it is: the
// scorer requires dossier.json to be byte for byte what its own copy writes.
//
// Run it outside the grader with MAKEFUN_OUTPUT_DIR standing in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Output rule that matters: never remove the output directory itself. The
// grader can run this with a root-owned /output inside a sticky parent, where
// deleting the directory fails with EPERM. So this program only ever clears
// the *contents* of the directories it writes, never the directories.

import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function clearContents(dir) {
  if (!existsSync(dir)) return;
  for (const name of readdirSync(dir)) {
    rmSync(join(dir, name), { recursive: true, force: true });
  }
}

// Make the output tree, clearing only what sits inside it.
mkdirSync(out, { recursive: true });
const appOut = join(out, 'app');
const shotsOut = join(out, 'screenshots');
mkdirSync(appOut, { recursive: true });
mkdirSync(shotsOut, { recursive: true });
clearContents(appOut);
clearContents(shotsOut);
cpSync(join(here, 'app'), appOut, { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), shotsOut, { recursive: true });
}

// The scorer's own caps (reference/gate.json): only text_max_bytes shapes the
// bytes; the others refuse an entry the scorer would refuse (more than 4
// screenshots or one over 256 KiB; more than 993 files and directories in
// app/ or 16 MiB of app files: app/ counts beside /output's own 1000-entry
// cap, its screenshots/ and dossier.json).
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 }),
);
