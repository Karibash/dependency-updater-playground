// Writes a file from a script instead of from one of Claude's tools.
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

const file = process.argv[2];
mkdirSync(dirname(file), { recursive: true });
writeFileSync(file, `${JSON.stringify({ writtenBy: 'script' })}\n`);
console.log(`wrote ${file}`);
