# Author: 书童. Fastest Run-Length Decoder (Python 3.13, stdlib only).
# Reads one line of run-length pairs (a lowercase letter a-z followed by a
# positive decimal count, e.g. a3b2c1) from stdin and writes the decoded
# string (aaabbc) to stdout. One compiled regex scan, one join, one write:
# no per-character Python loop, so CPU time stays in C the whole way.
import re
import sys

_findall = re.compile(rb"([a-z])(\d+)").findall
_parts = _findall(sys.stdin.buffer.read())
# No trailing newline: the output is exactly the decoded string.
sys.stdout.buffer.write(b"".join([ch * int(n) for ch, n in _parts]))
