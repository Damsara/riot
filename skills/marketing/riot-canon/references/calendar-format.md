> canon-version: 2026-12
> The shape of `calendar.md` (slots, ideas, results) and the rules for writing rows. The only place they are defined.

# Calendar format

`<docs home>/calendar.md`:

```
---
product: <slug>
hours-per-week: <n>
filled-through: YYYY-MM-DD
paused: YYYY-MM-DD
paused-why: <one line>
---

# Calendar

## Slots
| id | date | channel | format | occasion | idea | piece | status | fixed |
|---|---|---|---|---|---|---|---|---|

## Ideas
| id | idea | verdict | why | format | expires | status |
|---|---|---|---|---|---|---|

## Results
| piece | channel | link | measured | views | likes | comments | shares | saves | other | noticed | source |
|---|---|---|---|---|---|---|---|---|---|---|---|
```

## Values

- Ids: slots `S-001`, ideas `I-001`, never reused.
- Slot `idea` holds an idea id. Slot `piece` holds a path relative to the docs home.
- Slot `format`: `post`, `article`, `thread`, `video`, `launch`, `carousel`.
- Slot `status`: `open` (date and channel, nothing to say yet), `idea`, `drafted` (written, blocked), `ready`, `posted`, `skipped`.
- Slot `fixed`: `yes` for a post tied to its date, otherwise empty. The column is optional; a missing column reads as empty.
- `paused` and `paused-why` are present only while posting is paused.
- Idea `verdict`: `make`, `sharpen`, `reframe`, `drop`, or empty when not judged.
- Idea `status`: `backlog`, `slotted`, `used` (its slot is posted), `dropped`, `expired` (past `expires`).
- With no direction, an idea's `why` starts `no direction yet.`
- Dates are `YYYY-MM-DD`.
- Unknown values stay empty, including `hours-per-week` and `filled-through`. A 0 is a measured zero.
- Cells write `|` as `\|` and hold no line breaks.

## Writing rows

Any rung may write rows; keep the other rows as they are. No file yet: create it with all three headings and header rows. A piece drafted with no matching slot gets a new slot row dated the day it was drafted, with the platform as `channel`.

Results is append-only. A later measurement of the same piece is a new row. `source` is `typed`, `instagram`, `tiktok` or another named place.

A result the builder leaves out is a row with `piece` and `channel`, every number empty and `source` `not measured`. It is neither a zero nor a measurement, and the piece is not asked about again.

## Paused

Posting is stopped while something outside marketing gets fixed. While paused, suggest no posting, drafting or filling; results are still logged. When the builder says it is fixed, remove `paused` and `paused-why`, take each unposted slot dated from the `paused` day on, and each `drafted` or `ready` slot with no date. Set those with `fixed` `yes` to `skipped` and move the rest to the next empty days.

## Flat

Results are **flat** when the verdict is `not working` (verdict-format.md).

## v1 log lines

The first `calendar` run copies each line of manifesto section 9 into Results with `source` `v1 log`, leaving the originals. `piece` is the linked piece path, or `<date> <format> <occasion>` when the line has no link. The line's `result:` text goes in `noticed`. Every value the line does not state stays empty. Skip lines already copied.
