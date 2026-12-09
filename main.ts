import { mkdirSync, writeFileSync, chmodSync } from 'node:fs';

const entry = `2/5 stars. I walked into the vet with a perfectly good leg and walked out with a cone, a bill, and a treat I had to earn by sitting - which I already do for free.`;

if (entry.length > 200) throw new Error(`entry is ${entry.length} characters, limit 200`);

mkdirSync('/output', { recursive: true, mode: 0o755 });
writeFileSync('/output/entry.txt', entry, { encoding: 'utf8', mode: 0o644 });
chmodSync('/output/entry.txt', 0o644);

console.log(entry);
