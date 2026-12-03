import fs from 'node:fs';
import path from 'node:path';

const inputDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outputDir = '/output';

function readPrompt(): string {
  const candidates = [
    path.join(inputDir, 'prompt.txt'),
    path.join(inputDir, 'input.txt'),
    path.join(inputDir, 'prompt'),
    path.join(inputDir, 'input'),
  ];
  for (const file of candidates) {
    try {
      return fs.readFileSync(file, 'utf8');
    } catch {
      // try the next candidate
    }
  }
  return '';
}

function pickLine(prompt: string): string {
  const lines = prompt
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0);
  if (lines.length === 0) {
    return 'The office printer is jammed again, and this time it ate your badge.';
  }
  return lines.reduce((best, line) => (line.length > best.length ? line : best), lines[0]);
}

function main(): void {
  const prompt = readPrompt();
  const line = pickLine(prompt);
  const payload = JSON.stringify({ line }) + '\n';

  try {
    fs.mkdirSync(outputDir, { recursive: true });
  } catch {
    // output dir already exists
  }
  fs.writeFileSync(path.join(outputDir, 'line.txt'), payload);
  fs.writeFileSync(path.join(outputDir, 'line.json'), payload);
}

main();
