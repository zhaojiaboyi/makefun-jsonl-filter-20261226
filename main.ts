import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const inputDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const name = readdirSync(inputDir).find((entry) => entry.endsWith('.in')) || readdirSync(inputDir)[0];
const data = readFileSync(inputDir + '/' + name);
const kept = [];
const newline = Buffer.from([10]);

let start = 0;
for (let i = 0; i <= data.length; i++) {
  const atEnd = i === data.length;
  if (!atEnd && data[i] !== 10) continue;
  if (atEnd && start === data.length) break;
  const line = data.subarray(start, i);
  start = i + 1;

  let first = 0;
  let last = line.length - 1;
  while (first <= last && (line[first] === 32 || line[first] === 9 || line[first] === 13)) first++;
  while (last >= first && (line[last] === 32 || line[last] === 9 || line[last] === 13)) last--;
  if (first > last || line[first] !== 123 || line[last] !== 125) continue;

  let value;
  try {
    value = JSON.parse(line.toString('utf8'));
  } catch {
    continue;
  }
  if (value !== null && typeof value === 'object' && !Array.isArray(value)) {
    kept.push(line, newline);
  }
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputDir + '/' + name.replace(/\.in$/, '.out'), Buffer.concat(kept));
