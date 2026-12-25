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
```

- One page. `ends` is 4 to 6 weeks after `starts`.
- Exactly one constraint. One or two moves.
- `Worked if` has a threshold, a date and a place to look.
- `Why:` here is part of the page, not a teaching line.
- Table cells write `|` as `\|` and hold no line breaks.
- `status`: `active` while it runs; `finished` when its end date passed and the builder wants no successor yet; `replaced` when the builder drops it without one.

A revision copies the old file, unchanged, to `history/plan-<starts>.md` (add `-2`, `-3` when that name holds different content) before writing.
