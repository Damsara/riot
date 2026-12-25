# Riot v2 spec

Status: agreed 25 December 2026. Source decisions: RIOT-24 and its children.

Riot v2 takes someone who builds products and has never done marketing from a product to a direction, a one-page plan, a two-week calendar, and finished drafts. It judges their own ideas honestly and explains the marketing behind each step once. It is a rework in place, shipped as a major version.

Riot writes local markdown files and exports. It never posts and never calls a platform API.

In a git worktree other than the main checkout, Riot uses the main checkout's docs home.

## Journey

Six rungs: **start, plan, calendar, idea, draft, log**, then a weekly loop back to calendar.

| Command | Calls | Leaves behind |
|---|---|---|
| `/ask-riot` | router | one next command, why, rough time |
| `/riot-start` | `stance` | `manifesto.md` at `stage: chosen` |
| `/riot-plan` | `plan` | `plan.md` |
| `/riot-calendar` | `calendar` | `calendar.md` filled two weeks ahead |
| `/riot-idea` | `idea` | an idea with a verdict |
| `/riot-draft` | `piece` | a piece and its review record |
| `/riot-log` | `calendar` | a result row |

- Disciplines: `riot-canon`, `stance`, `plan`, `calendar`, `idea`, `piece`.
- Re-running a rung on a file that exists revises it. `/riot-revise` and `/riot-me` are removed.
- The five format wrappers are removed. `/riot-draft` takes the format from the calendar slot or the user's words. Each format's rules live in `piece/references/<format>.md`.
- Every rung ends by naming the next command, why, and roughly how long it takes, then offers to run it.

## Gates

Soft, so nobody is blocked from writing.

- Idea and draft run with no direction. Their output is labelled `no direction yet` (a piece gets `direction-version: 0` and `label: no direction yet`; an idea's `why` starts with the words), and product facts are saved to a manifesto at `stage: none`.
- Plan needs a chosen direction. Calendar needs a plan. Each names the missing rung and offers to run it.
- A draft whose idea has no verdict goes through `idea` first.

## Files

All under `<docs home>`, default `docs/riot`.

| File | Owner | Holds |
|---|---|---|
| `manifesto.md` | stance | product, audience, category, taste, direction, rules, history |
| `plan.md` | plan | the current one-page plan |
| `calendar.md` | calendar | slots, ideas, pieces, results |
| `verdicts.md` | the publishing app; Riot only reads it | each change of verdict and what was decided |
| `pieces/<stem>.md`, `pieces/<stem>.review.md` | piece | the draft and its review record |
| `history/` | whichever rung revises | exact earlier versions |
| `checkpoint.md` | stance | unfinished deep-mode or revision work |
| `exports/` | calendar | `.ics` and `.csv`, regenerated from `calendar.md` |

Other tools read these files, so the shapes below are a contract. Keep headings, column names and allowed values exact. Text inside a table cell has `|` written as `\|` and no line breaks.

### manifesto.md

Same nine sections as v1. Frontmatter gains three lines:

```
depth: quick | deep
teach: on | off
taught: [<concept-id>, ...]
```

- `depth` is `deep` only after the full debate has run.
- The testable outcome (audience action, success signal, review point) moves from section 5 to the plan's `worked if`.
- Section 9 (Log) is read for v1 pieces and no longer written. New pieces and results go in `calendar.md`.
- In a quick manifesto, sections that quick mode skips carry one line, `Not done yet (deep mode).`

### plan.md

One page, covering 4 to 6 weeks.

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

- Exactly one constraint. One or two moves.
- A post move has exactly `- Worked if: see Targets`. Any other move's `Worked if` is free text with a threshold, a date and a place to look. Where there is no baseline yet, the first move sets one.
- `Targets` rows are only added and the last row for a channel counts. `signal` is `sends`. Until the baseline is in, `baseline`, `target` and `agreed` are empty and `source` is `after the baseline`.
- A move may be something Riot can't draft, such as fixing onboarding or talking to ten users. `Not a marketing problem` is a valid constraint; the plan then names the real problem and stops at it.
- Leading signals first (saves, replies, signups per piece, "how did you hear about us"), revenue last.
- If napkin's positioning output exists in the repo, read it as evidence and cite it. Riot still writes its own plan.
- Agreement comes before saving. A revision copies the old plan to `history/plan-<starts>.md` first.

### calendar.md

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

- Ids: slots `S-001`, ideas `I-001`, never reused.
- Slot `idea` holds an idea id. Slot `piece` holds a path relative to the docs home.
- Slot status: `open`, `idea`, `drafted`, `ready`, `posted`, `skipped`.
- `paused` and `paused-why` are present only while posting is paused. Slot `fixed` is an optional column holding `yes` for a post tied to its date; missing reads as empty.
- A left-out result is a Results row with no numbers and `source` `not measured`. It is never zero and never counts as measured.
- Idea verdict: `make`, `sharpen`, `reframe`, `drop`, or empty when not judged. Idea status: `backlog`, `slotted`, `used`, `dropped`, `expired`.
- Dates are `YYYY-MM-DD`. Unknown numbers stay empty; never write 0 for unknown.
- Results is append-only. A later measurement of the same piece is a new row. `source` is `typed`, `instagram`, `tiktok` or another named place.
- A piece drafted with no calendar creates this file with its slot row dated the day it was drafted.

**Filling.** Ask how many hours a week the user will really keep, checked against what they kept so far. Convert to slots using the effort of each format, lower rather than higher. Fill 14 days ahead. Real dates first (releases in git, holidays the audience cares about, events the user names), then the plan's moves, then the backlog. A slot with nothing worth saying stays out; a thin week is better than filler. A named series may run past 14 days. Topping up only extends; it never rewrites a slot at `drafted` or later. Expired ideas are marked, not deleted.

**Exports.** On request, regenerate `exports/calendar.ics` (one all-day event per slot that isn't skipped, UID `<slot-id>@<product>`, summary `<channel>: <occasion>`) and `exports/calendar.csv` (the Slots columns). Exports are never edited by hand.

**Logging.** Take a link, any numbers, and one thing the user noticed. Append a Results row and move the slot to `posted`. Judge it by the verdict rules below, and say plainly whether there is enough to conclude anything.

### verdicts.md

Append-only, one entry each time the verdict changes. The publishing app writes it; Riot reads it and never gives a verdict that contradicts it.

```
## 2027-02-03: not working

- instagram: 7 posts since 2027-01-18, 1.9 sends each, target 3. Views fine.
- tiktok: too early, 3 posts since 2027-01-18.
- Left out: pieces/level-3.md on tiktok, not measured.
- Decided 2027-02-03: change angle
- Made before the change: pieces/the-app.md
```

The heading verdict is `working`, `not working`, `can't tell` or `too early`. `Decided` holds `more like <piece>`, `change opening`, `change angle`, `redo plan`, `two more weeks`, `pause posting`, `keep posting` or `nothing`. Typed store downloads are a `Downloads` line.

**Verdict rules.** Sends decide. A channel needs an agreed target and at least 6 results after the baseline or the last change; below that it is too early or can't tell. The full rules are in `riot-canon/references/verdict-format.md`.

### Review record

`pieces/<stem>.review.md` keeps v1's content and gains fixed sections so marks can be shown on the text:

```
## Reviewed draft
<the exact text the Cop read>

## Cuts
| cut | replaced with | reason | kind |
|---|---|---|---|

## Cop
stopped-at: <exact words from the reviewed draft, or none>
scrolled-at: <exact words from the reviewed draft, or none>
<the verdict in the Cop's shape>

## Claims
| claim | status | evidence |
|---|---|---|

## Status
validation-status: ready | blocked
unresolved: <list, or none>
```

- `## Reviewed draft` runs until the `## Cuts` heading. Drafts such as carousels carry their own `##` headings inside it.
- Cut `kind`: `rival` (the banned list), `slop` (unslop), `cop` (a Cop fix), `fact` (unsupported).
- Claim `claim` is exact words from the final text. Status: `supported`, `unsupported`, `opinion`.
- Any `unsupported` claim means `blocked`.

## Rungs

### Start: quick mode, the default first run

About five minutes and at most three replies.

1. Look first: README, landing copy, package description, recent commits, any marketing files.
2. Dispatch one sub-agent, about 10 searches: what people use instead, and a starter banned list with links.
3. Meanwhile send one message headed "correct anything" with the drafted product paragraph, audience, alternative, and at most five asks. "Just go" still needs three facts: what it does, who for, what they use today.
4. Ask one open question and keep the answer verbatim: what annoys you about this category?
5. Offer the positioning and three directions inline. The user picks one or merges two. A merge is saved as `assumed` with no extra turn.
6. Write the manifesto at `stage: chosen`, `depth: quick`. Hand off to plan.

No Cop, no debate, no taste round. Say once that deep mode exists.

### Start: deep mode

v1's ladder: full research, taste, four candidates including the decoy, nine objections, the Cop, choose or merge or send back once. It runs when the user asks, when start is re-run on a chosen manifesto, or when results are flat. It starts from what quick mode already saved. It is never pushed on a first run.

**Budget:** two research sub-agents at about 30 searches each (v1 allowed 60), four authors, one Cop. Objections come from the three challenger authors.

### Plan

Read the manifesto, results and what the repo shows. Draft the page, ask only what changes it (hours, any date that matters, what has been tried), then agree and save.

### Idea

For "I want to make a video about X", and for choosing what fills an open slot.

1. Restate the idea as: who it is for, what it promises them, the twist.
2. Judge it, pass or fail, on: **one hook** someone would stop for, **promise** the content can keep, **swap** (would it still work with a rival's name on it? then it fails), **share** (who sends this to whom, and why), **proof** (anything it needs that doesn't exist yet is marked `needs proof`).
3. Give one verdict with the reason first:
   - **Make**: passes all of them.
   - **Sharpen**: right idea, one named fix.
   - **Reframe**: right topic, wrong angle. Offer two better angles.
   - **Drop**: say so plainly, after offering two angles that might save it.
4. The user decides. Insisting on a dropped idea is allowed; record `drop` and draft it properly.

Coming up empty: offer three ideas from the plan, the audience's complaints and real dates, already judged. The Cop doesn't judge ideas.

### Draft

v1's piece loop with the fixed review record. Formats: `post`, `article`, `thread`, `video`, `launch`, and the new `carousel`.

The Cop stays: the bored reader of finished drafts and of the deep-mode argument.

**Carousel.** The piece holds the caption, then the slides:

```
## Caption
<text>

## Slides
### 1. statement
headline: ...
sub: ...
```

Slide kinds and their fields: `statement` (headline, sub), `number` (number, label, sub), `chat` (title, messages as `name: text` lines, with `me` for the reader's own), `card` (label, text, footer), `list` (headline, items), `end` (headline, sub, action). Slide 1 is the hook and stands alone in a grid. One idea per slide. 4 to 8 slides. Riot writes the words and picks the kind; drawing them is another tool's job, so a carousel is `ready` as copy, with rendering recorded as a remaining check.

### Log and router

`/ask-riot` picks the first that applies, ordered by what the builder would lose by waiting:

While posting is paused, it says so first and skips steps 1, 2, 6 and 7.

1. Today's slot, not `posted` or `skipped`: post it if `ready`, then `/riot-log`; else `/riot-draft` or `/riot-idea`.
2. A `ready` slot whose day has passed: ask whether it went out. Yes: `/riot-log`. No: post now, or move or skip the slot, which the router may save. A `fixed` slot suggests skipping.
3. News: a `not working` verdict with no decision (what it suggests, then `/riot-calendar`, or `/riot-plan` or `/riot-start` deep to redo the plan), then a target ready to agree (`/riot-plan`).
4. A `posted` slot dated three or more days ago, with no Results row: `/riot-log`.
5. Missing groundwork, the first of:
   - An unfinished checkpoint: finish it.
   - No chosen direction: `/riot-start`.
   - No active plan: `/riot-plan`.
6. A slot in the next three days, `open`, `idea` or `drafted`: `/riot-draft` or `/riot-idea`.
7. Calendar missing or filled less than 7 days ahead: `/riot-calendar`.
8. All clear: say so, and say when to come back.

## Teaching

- One marked line, `Why:`, of one to three plain sentences tied to what the user just said. At most two new concepts per output.
- Concepts are a closed list in `riot-canon/references/concepts.md`, each with an id, a plain meaning, and `evidence: solid | rule of thumb`.
- A concept taught once goes in `taught:` and is not explained again. "Why?" gets a longer answer and is not recorded. `teach: off` stops the lines.
- User-facing text uses plain words. Riot's own terms stay in skill text.

## Coming from v1

- v1 manifestos, pieces, reviews and logs are read as they are. Nothing is rewritten until a rung next saves that file, and the exact old version goes to `history/` first.
- A v1 manifesto at `stage: chosen` counts as `depth: deep`. Its section 5 outcome seeds the first plan's `worked if`.
- v1 log lines stay in section 9. The first `calendar` run copies them into Results with `source: v1 log` and leaves the originals.
- Removed commands are named in the changelog with their replacement. No aliases.

## Not in v2

Posting, scheduling, or reading analytics through platform APIs. Another tool may write Results rows using the contract above.
