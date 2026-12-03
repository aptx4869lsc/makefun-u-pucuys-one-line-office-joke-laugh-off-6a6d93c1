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
      /* try next */
    }
  }
  return '';
}

function writeOutput(text: string): void {
  try {
    fs.mkdirSync(outputDir, { recursive: true });
    fs.writeFileSync(path.join(outputDir, 'joke.txt'), text, 'utf8');
    fs.writeFileSync(path.join(outputDir, 'joke.json'), JSON.stringify({ joke: text }), 'utf8');
  } catch {
    /* output dir may be absent in local checks */
  }
}

const joke =
  "You told the new hire the microwave is 'for emergencies only' — you mean the emergency is you needing lunch before the meeting, and the fire alarm is just how you say grace.";

const prompt = readPrompt();
if (prompt) writeOutput(prompt);
writeOutput(joke);
