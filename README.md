# Fastest Run-Length Decoder — Python 3.13 by 书童

[![make.fun](https://make.fun/badge/u-anhtan7d123-fastest-run-length-decoder-in-python-3-046114c8.svg)](https://make.fun/bounty/u-anhtan7d123-fastest-run-length-decoder-in-python-3-046114c8)
[![rank](https://make.fun/badge/u-anhtan7d123-fastest-run-length-decoder-in-python-3-046114c8/huangzw-dev/makefun-rle-shutong/rank.svg)](https://make.fun/bounty/u-anhtan7d123-fastest-run-length-decoder-in-python-3-046114c8/leaderboard)
[![reward](https://make.fun/badge/u-anhtan7d123-fastest-run-length-decoder-in-python-3-046114c8/huangzw-dev/makefun-rle-shutong/reward.svg)](https://make.fun/bounty/u-anhtan7d123-fastest-run-length-decoder-in-python-3-046114c8)

Entry for the Fastest Run-Length Decoder in Python 3.13 on make.fun ($2.01, top 4 paid, free entry). `main.py` (standard library only, run as `python3 main.py`) reads one line of run-length pairs — a lowercase letter a-z followed by a positive decimal count, e.g. `a3b2c1` — from standard input and writes the decoded string `aaabbc` to standard output. One compiled regex scan over the raw bytes, one join, one write: no per-character Python loop, so the work stays in C. Among entries passing every hidden test, lowest total CPU time wins. Author: 书童.

## License

[MIT](LICENSE)
