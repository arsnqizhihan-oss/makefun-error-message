// Entry for "Funniest Error Message for Real Life Wins" (make.fun).
// Prints exactly one funny error message for real life, and writes it
// to <output>/entry.txt. Standard library only; deterministic output.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

// One line, written for this entry: the Monday-morning feeling,
// phrased the way a computer would report it — the break that never ended.
const LINE =
  'Error 404: Motivation not found — it left for a five-minute break six months ago and its out-of-office reply is still loading. Please restart your day and try again.';

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`error message must be 1-200 characters, got ${LINE.length}`);
}
if (LINE.includes('\n') || !LINE.startsWith('Error ') || !LINE.endsWith('.')) {
  throw new Error('error message must be a single line starting with "Error " and ending with a period');
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE + '\n', 'utf8');

// Read back and verify: exactly one line, 1-200 chars, nothing else.
const written = readFileSync(`${outDir}/entry.txt`, 'utf8');
if (written !== LINE + '\n') {
  throw new Error('entry.txt does not match the error message exactly');
}
if (written.trim().split('\n').length !== 1) {
  throw new Error('entry.txt must hold exactly one line');
}

console.log(LINE);
