---
name: riot-canon
description: riot's shared rules. Use whenever a riot discipline runs, or when reading or writing a riot manifesto, plan, calendar, idea or piece.
---

# riot canon

## The files

All under `<docs home>`, default `docs/riot`; a manifesto's own `docs-home:` line overrides it. In a git worktree other than the main checkout, the docs home is the main checkout's: `git worktree list` prints the main checkout first. One product has one copy of these files. Read the manifesto before anything else, then [checkpoints.md](references/checkpoints.md). No manifesto means a new product: the first discipline with a product fact to save creates one at `stage: none` per [manifesto-format.md](references/manifesto-format.md) and tells the builder the path. Other tools parse these files, so headings, column names and allowed values are written exactly as the format references give them:

- [manifesto-format.md](references/manifesto-format.md): manifesto, piece file, review record, v1 files
- [plan-format.md](references/plan-format.md): `plan.md`
- [calendar-format.md](references/calendar-format.md): `calendar.md`
- [verdict-format.md](references/verdict-format.md): `verdicts.md`, and how posts are judged

A rung that revises a file first copies the exact old version to `history/`. That includes the first save of any v1 file.

## Without a direction

A manifesto below `stage: chosen` has no direction. Idea and draft still run: label their output `no direction yet` as the format references say, and save the product facts the builder supplies to the manifesto at `stage: none`.

## Rounds

Quick start, plan and calendar bundle their questions into one message. Deep mode asks in rounds: a **round** is every question whose prerequisites are settled, asked together, one per message, at most **five**. During manifesto-building rounds, ask a question only if its answer changes a line in the manifesto. Ask about the past ("the last time that happened") rather than the future. Look up what the repo or the web can answer first.

Use answers the builder already supplied; ask again only when they conflict or leave a consequential ambiguity. Where the answer is a judgement call you can draft yourself, state the draft and ask the builder to confirm or correct it:

```
❓ Q1 · <title>: <question>
➡️ <your draft, one to three sentences>
```

Otherwise offer two to four options with your pick marked, plus "not sure, you pick":

```
❓ Q2 · <title>: <question>
a) <option> (pick)
b) <option>
c) not sure, you pick
```

Story questions (the origin, the bar description, what annoys the builder about the category) are asked open, with no options and no draft. "Not sure" takes your pick: log it under Open questions in section 8 as assumed, not decided. A builder's question gets answered, then the original question is asked again in plainer words.

## Teaching

Speak plain words to the builder; riot's own terms stay between you and these files. When a step rests on a marketing idea, add one line starting `Why:`, one to three plain sentences tied to what the builder just said. Ideas come only from the closed list in [concepts.md](references/concepts.md), at most two new ones per output. Record each taught id in the manifesto's `taught:` and leave it unexplained from then on. A builder who asks "why?" gets a longer answer, which is not recorded. `teach: off` in the manifesto stops the lines.

## Ending a rung

Every rung ends by naming the next command, why, and roughly how long it takes, then offers to run it. Times are rough estimates of the builder's attention.

| After | Next | Rough time |
|---|---|---|
| start | `/riot-plan` | 10 minutes |
| plan | `/riot-calendar` | 5 minutes |
| calendar | `/riot-draft` for the next slot, or `/riot-idea` for an open one | 10 minutes, or 5 |
| idea | `/riot-draft` | 10 minutes |
| draft | post it yourself, then `/riot-log` | 2 minutes |
| log | `/riot-calendar`, or what the results call for | 5 minutes |

While posting is paused (calendar-format.md), offer no draft and no posting.

`/riot-start` itself takes about 5 minutes in quick mode and about 20 in deep mode.

## The pack

When a sub-agent is dispatched, it receives manifesto sections 1 to 4 plus a one-paragraph state summary you write. It receives nothing from the conversation.

## Fan-out and fallback

Dispatch sub-agents with the words "dispatch a sub-agent" and the pack, one job each. Where the harness has no sub-agents, run the same prompts one after another in this context, in the order given, and write `sequential` into the manifesto's Debate minutes for that sitting (quick mode: into the research sections). Where there is no web access, write `unverified` at the top of any research and carry that mark into every citation of it. When a search budget runs out, the sub-agent writes what it has and lists what it could not find under a Gaps heading. Before dispatch, the builder may paste competitor URLs, audience threads, or reviews; these go into the pack as primary material.

## Budgets

- Quick start: one research sub-agent, about 10 searches.
- Deep start: two research sub-agents at about 30 searches each, four authors, one Cop, two relayed debate rounds, about twenty minutes of the builder's attention.

## Words

The concepts riot thinks with are defined in [leading-words.md](references/leading-words.md). Use the word in your own reasoning and in the manifesto, and say what it means in plain words to the builder.

## The practical line

No false claims about the product, no fabricated reviews or testimonials or press quotes, no attacks on private individuals. This is a practical rule, not a taste judgement: those three things get a builder banned from the venues the research just found.

## Other references

- Teaching list: [concepts.md](references/concepts.md)
- riot's leading words: [leading-words.md](references/leading-words.md)
- The bundled unslop pass: [unslop.md](references/unslop.md)
- Launch venue rules: [venues.md](references/venues.md)
- The Cop's brief: [cop.md](references/cop.md)
- The provocation seed list: [provocations.md](references/provocations.md)
- Session recovery and revision: [checkpoints.md](references/checkpoints.md)
- Final evidence and format validation: [final-check.md](references/final-check.md)
