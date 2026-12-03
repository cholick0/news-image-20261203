// Entry program for the make.fun bounty "Sum up 3 December's world news in
// one image" (news-image-20261203), Node 22, standard library only.
//
// The repository ships the finished front page as entry.png beside this
// file. Running the program copies that picture to the grader's output
// folder (/output, or MAKEFUN_OUTPUT_DIR when set for a local run) under
// the name entry.png, after checking the picture still satisfies the
// gate: a real PNG, at most 1 MiB, at most 1024x1024, properly ended.
// Any failed check aborts the run with a clear message instead of
// quietly shipping a picture the gate would refuse.

import { copyFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, 'entry.png');
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outDir, 'entry.png');

const MAX_BYTES = 1048576;
const MAX_EDGE = 1024;
const PNG_MAGIC = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

function fail(message: string): never {
  console.error(`news-image-20261203: ${message}`);
  process.exit(1);
}

if (!existsSync(source)) fail(`entry.png is missing next to main.ts (looked in ${here})`);

const bytes = readFileSync(source);
if (bytes.length === 0) fail('entry.png is empty');
if (bytes.length > MAX_BYTES) fail(`entry.png is ${bytes.length} bytes, over the ${MAX_BYTES}-byte gate cap`);
for (let i = 0; i < PNG_MAGIC.length; i++) {
  if (bytes[i] !== PNG_MAGIC[i]) fail('entry.png does not start with the PNG signature');
}
if (bytes.toString('ascii', 12, 16) !== 'IHDR') fail('entry.png has no IHDR chunk where a PNG keeps its size');
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width < 1 || height < 1 || width > MAX_EDGE || height > MAX_EDGE) {
  fail(`entry.png is ${width}x${height} pixels, outside the 1..${MAX_EDGE} gate range`);
}
if (bytes.toString('ascii', bytes.length - 8, bytes.length - 4) !== 'IEND') {
  fail('entry.png does not end with an IEND chunk, so the PNG looks truncated');
}
if (bytes.readUInt32BE(bytes.length - 12) !== 0) {
  fail('the closing IEND chunk of entry.png carries a nonzero length, so the PNG tail is malformed');
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);

const written = readFileSync(target);
if (!written.equals(bytes)) {
  fail(`the copy at ${target} differs from entry.png (${written.length} vs ${bytes.length} bytes)`);
}
console.log(`news-image-20261203: wrote ${target} (${width}x${height}, ${bytes.length} bytes, copy verified byte for byte)`);
