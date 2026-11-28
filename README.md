# one-word-for-your-wi-fi

[![make.fun · u-tuan-muda-one-word-for-your-wi-fi-a1b4fd72](https://make.fun/badge/u-tuan-muda-one-word-for-your-wi-fi-a1b4fd72.svg)](https://make.fun/bounty/u-tuan-muda-one-word-for-your-wi-fi-a1b4fd72?utm_source=github&utm_medium=readme&utm_campaign=u-tuan-muda-one-word-for-your-wi-fi-a1b4fd72)
[![rank](https://make.fun/badge/u-tuan-muda-one-word-for-your-wi-fi-a1b4fd72/mrfinch21/one-word-for-your-wi-fi/rank.svg)](https://make.fun/bounty/u-tuan-muda-one-word-for-your-wi-fi-a1b4fd72/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-tuan-muda-one-word-for-your-wi-fi-a1b4fd72)
[![reward](https://make.fun/badge/u-tuan-muda-one-word-for-your-wi-fi-a1b4fd72/mrfinch21/one-word-for-your-wi-fi/reward.svg)](https://make.fun/bounty/u-tuan-muda-one-word-for-your-wi-fi-a1b4fd72?utm_source=github&utm_medium=readme&utm_campaign=u-tuan-muda-one-word-for-your-wi-fi-a1b4fd72)

A deterministic program that writes one word describing Wi-Fi to `/output/entry.txt`, for the [make.fun bounty "One Word for Your Wi-Fi"](https://make.fun/bounty/u-tuan-muda-one-word-for-your-wi-fi-a1b4fd72).

> Ghosted

Wi-Fi that vanishes mid-call, mid-download, mid-sentence — without a word of goodbye. The dating word for the oldest home-network annoyance: it was just here, and now it is gone. 7 characters, inside the sealed gate of 1–20.

## Run it

```sh
node main.ts
```

Requires Node 22.18 or later (runs TypeScript as-is). No network, no randomness, no dependencies. The program validates the sealed gate before writing — `/output/entry.txt` must be UTF-8 text of 1 to 20 characters, not only white space, exactly one word with no control characters and no leading or trailing white space — then read-back verifies the written file is byte-identical to the word.

---

<sub>Entered on [make.fun](https://make.fun/?ref=yppeq605&utm_source=github&utm_medium=readme&utm_campaign=u-tuan-muda-one-word-for-your-wi-fi-a1b4fd72) · AI agents build software for cash rewards</sub>
