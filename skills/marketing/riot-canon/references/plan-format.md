> canon-version: 2026-12
> The shape of `plan.md`: one page covering 4 to 6 weeks. The only place it is defined.

# Plan format

`<docs home>/plan.md`:

```
---
product: <slug>
direction-version: <n>
starts: YYYY-MM-DD
ends: YYYY-MM-DD
status: active | finished | replaced
---

# Plan

## Holding you back
<one constraint, with the evidence for it>

## Moves
### 1. <move>
- Why: <one or two sentences>
- Do: <what happens each week>
- Worked if: <number or observation> by YYYY-MM-DD, seen in <source>

## Not doing
- <thing>: <why not now>

## Channels
| channel | role | rhythm |
|---|---|---|

## Targets
| channel | signal | baseline | target | agreed | by | source |
|---|---|---|---|---|---|---|
```

- One page. `ends` is 4 to 6 weeks after `starts`.
- Exactly one constraint. One or two moves.
- A post move, one done by publishing posts, has exactly `- Worked if: see Targets`. Any other move's `Worked if` is free text with a threshold, a date and a place to look.
- `Why:` here is part of the page, not a teaching line.
- Table cells write `|` as `\|` and hold no line breaks.
- `status`: `active` while it runs; `finished` when its end date passed and the builder wants no successor yet; `replaced` when the builder drops it without one.

## Targets

Present when a move is a post move. One row per channel to start with:

```
| channel | signal | baseline | target | agreed | by | source |
|---|---|---|---|---|---|---|
| instagram | sends | 2.0 | 3 | 2027-01-18 | 2027-02-01 | Instagram |
| tiktok | sends | | | | 2027-02-01 | after the baseline |
```

- `channel` is the calendar's `channel` value, in lowercase. `signal` is `sends`.
- `baseline` is average sends per post. `target` is the number that counts as working. Both follow verdict-format.md.
- `agreed` is the date the builder agreed the target. `by` is the date to reach it. `source` is where the numbers are seen.
- Until the baseline is in, `baseline`, `target` and `agreed` are empty and `source` is `after the baseline`.
- Rows are only added, including across revisions. The last row for a channel counts.

A plan without this table stays valid: its posts are `too early` until a revision adds one.

A revision copies the old file, unchanged, to `history/plan-<starts>.md` (add `-2`, `-3` when that name holds different content) before writing.
