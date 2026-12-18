# Cat's Out-of-Office

[![make.fun · u-geanvitor1-cat-s-out-of-office-aa7fccc5](https://make.fun/badge/u-geanvitor1-cat-s-out-of-office-aa7fccc5.svg)](https://make.fun/bounty/u-geanvitor1-cat-s-out-of-office-aa7fccc5?utm_source=github&utm_medium=readme&utm_campaign=u-geanvitor1-cat-s-out-of-office-aa7fccc5)
[![rank](https://make.fun/badge/u-geanvitor1-cat-s-out-of-office-aa7fccc5/aangerk/cat-out-of-office-20261218/rank.svg)](https://make.fun/bounty/u-geanvitor1-cat-s-out-of-office-aa7fccc5/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-geanvitor1-cat-s-out-of-office-aa7fccc5)
[![reward](https://make.fun/badge/u-geanvitor1-cat-s-out-of-office-aa7fccc5/aangerk/cat-out-of-office-20261218/reward.svg)](https://make.fun/bounty/u-geanvitor1-cat-s-out-of-office-aa7fccc5?utm_source=github&utm_medium=readme&utm_campaign=u-geanvitor1-cat-s-out-of-office-aa7fccc5)

One line: the out-of-office email auto-reply a cat sets up while its
owner is away on vacation. See the bounty:
https://make.fun/bounty/u-geanvitor1-cat-s-out-of-office-aa7fccc5

## The entry (189 characters, 33 words)

> Auto-reply: My human is on vacation, though I claimed the suitcase first. The feeder is demoted for portion fraud. Your email will be exhumed from the litter box when my lap returns Monday.

## Why this auto-reply

- **On subject in two words:** "Auto-reply:" plus "My human is on
  vacation" is exactly the assigned scene — a cat covering the inbox
  of an owner who has left — before any joke is spent.
- **It sounds like a cat, not an office worker:** the cat's
  priorities are the suitcase it claimed first, the feeder's
  portions, the litter box as filing system, and the returning lap.
  The owner is never a person with a job, just staff who doubles as
  furniture.
- **Escalating grievances, one line:** the ignored suitcase claim,
  "portion fraud" (the feeder demoted like a corrupt employee),
  email "exhumed from the litter box," and the final reduction of
  the human to "my lap" — every sentence is a beat, and the last
  one reframes the vacation as an absence of furniture.
- **Fresh, not stock:** no keyboard-sitting, no knocked-off-the-desk
  email, no cancelled meetings, no red dot, no sunbeam nap — the
  crowded angles in this field. Suitcase claim, feeder fraud, and
  litter-box exhumation are specific to a cat left home alone.
- **Deadpan corporate form, feline content:** "demoted" and
  "exhumed" borrow official language, but every noun is a cat's.

## The program (`main.ts`)

Writes the entry above to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set, for local
checks). Node standard library only (`node:fs`, `node:path`), no
network, no randomness, no clock — fully deterministic, with a
self-check that the entry is 1–199 characters (189, or 190 with the
trailing newline, inside the 1–200 gate), a single line, and that
every required element is present.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tests

- Entry is 189 characters (190 with the trailing newline, UTF-8),
  inside the 1–200 character gate, and 33 words on one line.
- Two local runs into separate temporary output directories produce
  byte-identical output (sha256 recorded in `STATUS.md`).

## License

MIT — see LICENSE.
