// Runs for the given number of seconds, and records in a file how it ended.
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

const seconds = Number(process.argv[2]);
const file = process.argv[3];
const started = Date.now();
const record = (state) => {
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, `${JSON.stringify({ state, seconds, elapsed: Math.round((Date.now() - started) / 1000) })}\n`);
};

for (const signal of ['SIGTERM', 'SIGINT', 'SIGHUP']) {
  process.on(signal, () => {
    record(`killed by ${signal}`);
    process.exit(1);
  });
}

record('running');
console.log(`started, will run for ${seconds} seconds`);
setTimeout(() => {
  record('finished');
  console.log(`finished after ${Math.round((Date.now() - started) / 1000)} seconds`);
}, seconds * 1000);
