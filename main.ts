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

  for (const candidate of candidates) {
    try {
      if (fs.statSync(candidate).isFile()) {
        return fs.readFileSync(candidate, 'utf8');
      }
    } catch {
      // Try the next candidate.
    }
  }

  try {
    const entries = fs.readdirSync(inputDir);
    if (entries.length > 0) {
      const first = path.join(inputDir, entries[0]);
      if (fs.statSync(first).isFile()) {
        return fs.readFileSync(first, 'utf8');
      }
    }
  } catch {
    // Fall through to the built-in line.
  }

  return '';
}

const prompt = readPrompt();
const line = "Your grandma's secret ingredient was MSG — your version 'never tastes the same' because you season yours with nostalgia instead of salt.";

fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, 'line.txt'), line + '\n', 'utf8');
fs.writeFileSync(path.join(outputDir, 'prompt.txt'), prompt, 'utf8');
