---
name: calendar
description: Run the content calendar. Use when the builder wants to schedule or fill the next weeks, export the calendar, or report how a posted piece did.
---

# calendar

Call the Skill tool with "riot-canon".

Read riot-canon's calendar-format.md before writing, and its verdict-format.md before judging a result. Copy any uncopied v1 log lines into Results on every run. Then take the branch the request names: a posted piece or `/riot-log` is **Logging**, a request for files is **Exports**, anything else is **Filling**.

## Filling

While posting is paused, fill nothing: say why, and resume per calendar-format.md once the builder says it is fixed.

Filling needs a plan. Without an active `plan.md`, say that plan is the missing step and offer to run it; on yes, call the Skill tool with "plan".

1. Ask how many hours a week the builder will really keep, checked against what they posted so far.
2. Turn hours into slots with the rough effort per format, rounding down. These are editorial estimates; the builder's own times replace them.

   | post | thread | carousel | video | article | launch |
   |---|---|---|---|---|---|
   | 30 min | 1 h | 2 h | 3 h | 4 h | 4 h |

3. Fill 14 days ahead, in this order: real dates (releases in git, holidays the audience cares about, events the builder names), then the plan's moves, then the backlog. A slot with nothing worth saying stays out; a thin week beats filler. A named series may run past 14 days.
4. Set `filled-through` to the last day you planned, gaps included.

Topping up only extends: slots at `drafted`, `ready`, `posted` or `skipped` stay as they are. Ideas past `expires` are marked `expired` and kept. A change agreed after a verdict (verdict-format.md) may also rewrite slots at `open` or `idea`.

Exit: every new slot has a date inside the window and a status, and the hours they cost fit the builder's figure.

## Exports

Regenerate both from `calendar.md`, overwriting; `calendar.md` is the only file edited by hand. Unescape `\|` in exported text.

- `exports/calendar.ics`: valid RFC 5545, one all-day event per slot that isn't `skipped`, UID `<slot-id>@<product>`, summary `<channel>: <occasion>`.
- `exports/calendar.csv`: the Slots columns, every slot.

## Logging

1. Take a link, any numbers, and one thing the builder noticed. Missing numbers stay empty. A result the builder drops is recorded as `not measured`.
2. Append a Results row, move the slot to `posted` and its idea to `used`.
3. Judge it per verdict-format.md, and say plainly whether there is enough to conclude anything.
4. When results are flat (calendar-format.md), suggest what verdict-format.md gives. For a redone plan, that is re-running plan, or `/riot-start` for deep mode if the plan was followed.

Exit: the row is in Results, the slot says `posted`, and the builder has the verdict.
