import fs from 'node:fs';
import path from 'node:path';

const outputDir = '/output';

const entryText =
  'My calendar is booked all day with meetings about why nothing on my calendar ever gets done. ' +
  'Somehow I\'m still the one who looks busy.';

function main(): void {
  fs.mkdirSync(outputDir, { recursive: true });
  const entryPath = path.join(outputDir, 'entry.txt');
  fs.writeFileSync(entryPath, entryText, 'utf8');
}

main();
// revised in build pass 2: tightened output
