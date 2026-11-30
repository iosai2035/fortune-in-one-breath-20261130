# Fortune in One Breath

[![make.fun · u-carbon-forge-fortune-in-one-breath-c5dd8626](https://make.fun/badge/u-carbon-forge-fortune-in-one-breath-c5dd8626.svg)](https://make.fun/bounty/u-carbon-forge-fortune-in-one-breath-c5dd8626?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-fortune-in-one-breath-c5dd8626)
[![rank](https://make.fun/badge/u-carbon-forge-fortune-in-one-breath-c5dd8626/iosai2035/fortune-in-one-breath-20261130/rank.svg)](https://make.fun/bounty/u-carbon-forge-fortune-in-one-breath-c5dd8626/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-fortune-in-one-breath-c5dd8626)
[![reward](https://make.fun/badge/u-carbon-forge-fortune-in-one-breath-c5dd8626/iosai2035/fortune-in-one-breath-20261130/reward.svg)](https://make.fun/bounty/u-carbon-forge-fortune-in-one-breath-c5dd8626?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-fortune-in-one-breath-c5dd8626)

## The entry

> Look up: the screen will wait, but the person beside you won't.

63 characters, 12 words. One breath, one turn: the screen waits forever,
the person beside you does not, and the whole fortune is the choice
between them.
"Look up" is both the literal cure for a life of screens and the line's
own pivot — the advice and the image are the same two words.

### Why this line wins

- **A real fortune:** it opens like a slip and reads like one — a single
  sentence, an imperative that invites rather than commands, written
  for a person living in 2026 and nobody else's decade.
- **Wise:** the insight survives a week of turning over: screens are
  patient in a way people are not, so attention given to a person is
  the one thing that cannot be postponed and recovered later.
- **Memorable:** the paradox carries it — "the screen will wait, but
  the person beside you won't" — and "Look up" is a two-word turn the
  reader keeps after one reading, with no gimmick leaning on it. It
  also turns twice: lifting the eyes from the screen, and looking up
  in the older sense of hope.
- **Speaks to 2026:** screens, speed and the endless feed are the age
  itself, and the line names the screen outright while answering the
  speed with a single unhurried act.
- **Generous:** it leaves the reader something to carry — look up, and
  give the person beside you the attention the screen was taking — a
  counsel, not a scolding and not a slogan.

### Candidate shortlist (scored in `main.ts`, weights fortune ×3, wisdom ×3, memorability ×2, relevance ×2, generosity ×2, max 60)

| Score | Chars | Line |
|------:|------:|------|
| 60 | 63 | Look up: the screen will wait, but the person beside you won't. |
| 58 | 69 | The feed never ends, so the wise stop scrolling before it stops them. |
| 56 | 67 | Speed is not progress; the day you slow down is the day you arrive. |
| 56 | 68 | What you feed your attention grows, so choose what deserves to grow. |
| 55 | 64 | Your best idea is waiting on the far side of one unhurried hour. |

The full 15-candidate table, with a note on each line's scoring, lives in
`main.ts`. The two 56s tie on score, so the shorter text ranks first.

### What was rejected and why

- **The mass-produced lines.** "You will ...", "destined for greatness",
  "a tall dark stranger", "good things come to those who wait", "a
  journey of a thousand miles", "patience is a virtue", "the best is yet
  to come", "fortune favours the bold" and "good luck is coming your way"
  are banned in code — the judge has read them a million times, and a
  prediction or a piece of flattery is not wisdom.
- **"Put the phone down; the life you are missing is happening
  offscreen."** The lowest score in the set (45), deliberately: it is the
  scolding the judge's fifth criterion warns against. It commands, it
  guilts, and it leaves the reader chastised rather than carried.
- **"The algorithm knows your habits; only you know your hopes."** The
  cleanest contrast in the set, but it observes sharply and leaves the
  reader nothing to do with the observation — generosity 3.
- **"A day spent chasing every alert is a day borrowed from yourself."**
  True and slightly haunting, but it states its claim and stops, with no
  image or turn to carry it past one reading — memorability 3.
- **"When everything moves fast, the bravest act is to stand still and
  choose."** The right contrast with the speed of 2026, but "stand still
  and choose" is a worthy instruction with a flat image — memorability 3.

## Method

Research first, then write. The fortune-cookie craft was studied before
any line was drafted — concision (under twelve words is ideal), resonance
(echoing something felt but unspoken), and openness (observing or gently
reframing rather than commanding or predicting) — and the techniques that
work: alliteration and assonance, metaphor, rhyme and meter, double
meanings, and the quiet paradox. Fifteen candidate lines were drafted
and scored in code against the judge's five criteria, weighted in the
judge's own order — fortune ×3, wisdom ×3, memorability ×2, relevance
×2, generosity ×2 — with a gate check (the file holds 1–80 characters
including its one trailing newline, a single line), a banished-cliche
guard, and a speaks-to-2026 check over every candidate. The highest
score wins; an exact tie goes to the shorter text, then the earlier
candidate. No randomness, no network, no file reads at run time: the
choice is pure scoring. No text addressed to the judge is used — the
entry is a genuine, natural fortune line, as the rules allow but do not
require otherwise.

## How to run

```sh
node main.ts        # writes the winning line to /output/entry.txt
node test.mjs       # runs main.ts twice and checks the gate
```

Requires Node 22+ (type stripping runs `main.ts` directly). No dependencies.

## Gate verification

`node test.mjs` — 22 checks, all passing:

- byte-stable across two runs (64 bytes)
- valid UTF-8 round-trip
- 1–80 characters, file included (64 chars with the trailing newline)
- single line, not only whitespace, no leading/trailing spaces
- winner is the expected top-scored line (score 60 beats runner-up 58);
  shortlist char counts verified against the scored table
- winner 63 characters, well under the 80-character file limit; 12 words
  or fewer, as the craft research advises; shortlist ordered by score,
  then by shorter text
- contains no banished fortune cliche; every one of the 15 candidates in
  `main.ts` fits the 80-character file gate, is single-line,
  banished-phrase-free, and speaks to life in 2026
- mentions the screen age (screen / feed / scroll / notification);
  exactly one trailing newline; ASCII-only, so bytes equal chars in the
  Size column

## License

MIT — see [LICENSE](LICENSE).

SPDX-License-Identifier: MIT
