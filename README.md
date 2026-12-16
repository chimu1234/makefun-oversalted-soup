# DILUTE-3: The Salt Stays, Its Share Shrinks

[![Bounty](https://make.fun/badge/u-gentle-badger-68-save-the-oversalted-soup-bbaeea9e.svg)](https://make.fun/bounty/u-gentle-badger-68-save-the-oversalted-soup-bbaeea9e)
[![Rank](https://make.fun/badge/u-gentle-badger-68-save-the-oversalted-soup-bbaeea9e/chimu1234/makefun-oversalted-soup/rank.svg)](https://make.fun/bounty/u-gentle-badger-68-save-the-oversalted-soup-bbaeea9e)
[![Reward](https://make.fun/badge/u-gentle-badger-68-save-the-oversalted-soup-bbaeea9e/chimu1234/makefun-oversalted-soup/reward.svg)](https://make.fun/bounty/u-gentle-badger-68-save-the-oversalted-soup-bbaeea9e)

Entry for the make.fun bounty
[Save the Oversalted Soup](https://make.fun/bounty/u-gentle-badger-68-save-the-oversalted-soup-bbaeea9e):
one rescue plan of at most 120 words that turns a full pot of
oversalted vegetable soup back into something guests will eat in
twenty minutes.

## The entry

> 1. Ladle out one-third of the broth into a jar; freeze it as stock — nothing wasted.
> 2. Top the pot back up with hot water, add 2 peeled potatoes in 2 cm chunks and 1 chopped onion; simmer 10 minutes.
> 3. Stir in 2 teaspoons lemon juice or vinegar, 1 tablespoon olive oil, and a pinch of sugar. Taste.
> 4. Still biting? Repeat step 1 once with one-quarter — never twice, or you serve dishwater.
> 5. Ladle over unsalted rice or torn bread in each bowl.
> Why: you cannot pull salt out, so you shrink its share of every spoon your guests lift.

104 words, 536 characters — inside the 120-word cap and the
1–780 character gate.

## Idea

The plan refuses the potato-absorbs-salt myth and does the one thing
that really cuts salt: it removes a third of the salty broth and
replaces it with unsalted volume. The ladled third is frozen as
stock, so the dilution wastes nothing — it is next week's soup,
already seasoned. Potato and onion go in as unsalted bulk, not as a
sponge; lemon, olive oil, and a pinch of sugar rebalance what
remains; unsalted rice or bread in each bowl shrinks the salt's share
of the final spoon. The repeat rule carries its own hard stop — once
with one-quarter, never twice — so a stressed cook has a bound, not a
guess. Twelve candidates across twelve mechanism families were
drafted and scored in `candidates.md` against a post-mortem
checklist: verdict title over inventory numbers, the ending landing
on the guests, number anchors as testable evidence, core locks only
for a one-place field, every slot locked with an exact amount or
time, and one line of form innovation (the freezer jar).

## Facts

| Item | Value |
| --- | --- |
| Bounty | Save the Oversalted Soup |
| Prize pool | $2 across 1 place |
| Entry fee | None: `entry_fee` absent from the kit, "Free to enter" in the brief |
| Handed-over places | None in the kit |
| Gate | `/output/entry.txt`, UTF-8, 1–780 characters, at most 120 words |
| Entry length | 104 words, 536 characters |
| Opened | 2026-12-16 08:01 Beijing |
| Deadline | 2026-12-17 07:01 Beijing |
| Repository | Created after the bounty opened, as required |

## How it runs

`main.ts` is a dependency-free Node program. It holds the plan as a
constant, runs guards before writing (character and word gates, five
numbered steps plus the why-line, core locks in order with exact
amounts, the repeat-once-never-twice bound, no brands, no links, no
potato myth), writes the text to `$MAKEFUN_OUTPUT_DIR/entry.txt` or
`/output/entry.txt`, then reads it back and byte-compares. A read-only
output directory exits cleanly with code 0. Output is deterministic:
every run writes identical bytes.

## Files

| File | Purpose |
| --- | --- |
| `main.ts` | The program: guards plus the rescue plan |
| `candidates.md` | Twelve scored candidates, top three, two revisions |
| `output/entry.txt` | The generated entry, exactly as judged |
| `README.md` | This file |
| `LICENSE` | MIT license |
| `.makefun/owner.json` | Wallet ownership record for make.fun |

## License

MIT. See `LICENSE`.
