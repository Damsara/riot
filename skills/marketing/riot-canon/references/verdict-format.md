> canon-version: 2026-12
> How posts are judged, and the shape of `verdicts.md`. The only place they are defined.

# Verdict

## Judging posts

**Sends** decide: how often people passed a post on, held in the Results `shares` column. Each channel is judged on its own, from the plan's Targets (plan-format.md) and the calendar's Results.

- A post's result is its first Results row measured 3 to 5 days after it went out. An empty `shares` cell or a `not measured` row is no result. It is never zero.
- **Baseline**: average sends of the posts from the plan's first 14 days, or longer until two have results.
- **Target**: the baseline plus half again, rounded up, at least 1. Offer it once the 14 days are over and each baseline post has a result, was left out or is past day 5. The builder may change the number, and it counts once they agree it.
- **Counted posts**: those that went out after the baseline or the last change of angle or opening, whichever is later, and have a result.

| channel verdict | when |
|---|---|
| `working` | at least 6 counted results, average sends at or above the target, and still so without the best one |
| `not working` | at least 6 counted results, and that is not met |
| `can't tell` | fewer than 6 results, though at least 6 posts since the baseline or change are past day 5, not counting any left out |
| `too early` | everything else, including no agreed target |

Overall: `working` if either channel is, else `not working` if either is, else `can't tell` if either is, else `too early`. Below 6 results, say it is too early or can't tell, whatever the numbers look like.

A move that isn't a post is judged by its own `Worked if` line.

## What a verdict suggests

| verdict | suggests |
|---|---|
| `working` | more like the posts with the most sends |
| `not working`, average views below the baseline posts' | another opening or format |
| `not working`, views fine | another angle |
| `not working` again after that change | redo the plan |
| `too early` as the plan ends | two more weeks |

## verdicts.md

`<docs home>/verdicts.md`, one entry each time the verdict changes, newest last:

```
## 2027-02-03: not working

- instagram: 7 posts since 2027-01-18, 1.9 sends each, target 3. Views fine.
- tiktok: too early, 3 posts since 2027-01-18.
- Left out: pieces/level-3.md on tiktok, not measured.
- Decided 2027-02-03: change angle
- Made before the change: pieces/the-app.md
```

- Heading: the date, then `working`, `not working`, `can't tell` or `too early`.
- One line per channel: the channel, then a sentence for people.
- `Left out`: one line per left-out result the verdict covers.
- `Decided`: the date, then `more like <piece>`, `change opening`, `change angle`, `redo plan`, `two more weeks`, `pause posting`, `keep posting` or `nothing`. Missing until the builder decides.
- `Made before the change`: the pieces already drafted when the change was agreed, separated by commas. They may still go out and do not count.
- Store downloads the builder types: `- Downloads <from YYYY-MM-DD> to <to YYYY-MM-DD>: Apple <n>, Google <n>`, leaving out a store that was not typed. They never change a verdict.

The file is append-only: earlier lines are never edited.

**Who writes it.** The app that publishes the posts, by these rules. Riot reads it and writes nothing to it. Where it holds a verdict, give that one. Where there is no file, judge by the rules above and say the answer in the conversation.
