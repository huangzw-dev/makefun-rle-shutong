// Author: 书童. Fastest Run-Length Decoder entry note: the bounty runs
// `python3 main.py` (Python 3.13, standard library only, repo at most 1 MiB),
// reading one line like a3b2c1 from stdin and writing aaabbc to stdout.
// The real entry is main.py beside this file; this TypeScript twin mirrors
// the same algorithm so the logic is readable in either runtime.
import { readFileSync } from 'node:fs';

const line = readFileSync(0, 'utf8'); // regex scan ignores the trailing newline
const parts: string[] = [];
const re = /([a-z])(\d+)/g;
let m: RegExpExecArray | null;
while ((m = re.exec(line)) !== null) parts.push(m[1].repeat(Number(m[2])));
process.stdout.write(parts.join('')); // no trailing newline: exact decoded string
