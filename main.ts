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
      if (fs.existsSync(file)) return fs.readFileSync(file, 'utf8');
    } catch {
      /* keep scanning */
    }
  }
  return '';
}

function writeOutput(text: string): void {
  try {
    fs.mkdirSync(outputDir, { recursive: true });
    fs.writeFileSync(path.join(outputDir, 'joke.txt'), text, 'utf8');
  } catch {
    /* output dir may be absent in local checks */
  }
}

const joke =
  'You told the new hire the open-plan office is a family — then made him take the 7 a.m. client call alone, so now he knows exactly which kind of family we are.';

const prompt = readPrompt();
if (prompt.length > 0) writeOutput(joke);
console.log(joke);
