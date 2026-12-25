---
name: ask-riot
description: "Not sure what to do next with a product's marketing? Reads your riot files and names one command."
disable-model-invocation: true
---

# Ask Riot

Call the Skill tool with "riot-canon".

Find every `manifesto.md` under the docs home, outside `history/`. For each, read it with `checkpoint.md`, `plan.md`, `calendar.md` and `verdicts.md`, and write nothing except the slot edit in step 2. With several products, ask which one first.

While `calendar.md` has `paused`, say first that posting is paused and why, and skip steps 1, 2, 6 and 7. When the builder says it is fixed, name `/riot-calendar`.

Take the first that applies:

1. A slot dated today that isn't `posted` or `skipped`: when it is `ready`, tell the builder to post it, then `/riot-log`; otherwise `/riot-draft`, or `/riot-idea` when it has no idea.
2. A `ready` slot whose day has passed: ask whether it went out. Yes: `/riot-log`. No: they post it now, then `/riot-log`; or move it to the next empty day or skip it, and save the new `date` or `skipped` status on that slot. For a `fixed` slot, recommend skipping.
3. News (verdict-format.md), the first of: Flat results not yet `Decided`, so say what the verdict suggests and name `/riot-calendar`, or for a redone plan `/riot-plan` (`/riot-start` for deep mode if the plan was followed); a target ready to agree: `/riot-plan`.
4. A `posted` slot dated three or more days ago with no Results row: `/riot-log`.
5. Missing groundwork, the first of:
   - An unfinished checkpoint: finish it with `/riot-start`, naming the earliest unfinished step rather than blindly repeating `next-step`, per riot-canon's Resume validation.
   - No chosen direction: `/riot-start`.
   - No plan that is `active` and before its `ends` date: `/riot-plan`.
6. A slot in the next three days that is `open`, `idea` or `drafted`: `/riot-draft`, or `/riot-idea` when it has no idea.
7. No calendar, or `filled-through` less than 7 days ahead: `/riot-calendar`.
8. All clear: say so, and say when to come back.

Answer with one command, why, and roughly how long it takes, then offer to run it.

## Outside the path

A specific idea to test is `/riot-idea`; something to write now is `/riot-draft`. Both work at any point.
