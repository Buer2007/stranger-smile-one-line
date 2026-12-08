import * as fs from 'node:fs';

// Revised: an unseen stranger's genuine, gently funny compliment.
const hook =
  "I can't see you, but I'm already impressed by how you're handling being a person today.";

const chars = [...hook].length;
if (chars < 1 || chars > 160) {
  throw new Error(`Hook must be 1..160 characters, got ${chars}`);
}

fs.mkdirSync('/output', { recursive: true });
fs.writeFileSync('/output/entry.txt', hook, { encoding: 'utf8' });
console.log(`Wrote /output/entry.txt (${chars} chars)`);
