// v7 Saturday Broadsheet — news-image-20261128 (Node 22, standard library only).
// The entry image lives beside this file as entry.png; the program copies it,
// byte for byte, to /output/entry.png. Nothing else is read, nothing is drawn
// at run time, no network is used, so both runs write identical bytes.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, 'entry.png');
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outDir, 'entry.png');

// Create /output when it is missing; never remove the directory itself.
if (!existsSync(outDir)) mkdirSync(outDir, { recursive: true });

// The gate's own limits, checked locally so a bad image is loud before submit.
const bytes = statSync(source).size;
if (bytes > 1048576) throw new Error(`entry.png is ${bytes} bytes (max 1048576)`);
const head = readFileSync(source).subarray(0, 24);
const isPng = head[0] === 0x89 && head[1] === 0x50 && head[2] === 0x4e && head[3] === 0x47;
if (!isPng) throw new Error('entry.png is not a PNG');
const width = head.readUInt32BE(16);
const height = head.readUInt32BE(20);
if (width > 1024 || height > 1024) throw new Error(`entry.png is ${width}x${height} (max 1024x1024)`);

copyFileSync(source, target);
console.log(`copied entry.png (${bytes} bytes, ${width}x${height}) to ${target}`);
