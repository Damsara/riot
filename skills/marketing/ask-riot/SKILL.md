---
name: ask-riot
description: "Not sure what to do next with a product's marketing? Reads your riot files and names one command."
disable-model-invocation: true
---

# Ask Riot

Call the Skill tool with "riot-canon".

Find every `manifesto.md` under the docs home, outside `history/`. For each, read it with `checkpoint.md`, `plan.md` and `calendar.md`, and write nothing. With several products, ask which one first.

Take the first that applies:

1. An unfinished checkpoint: finish it with `/riot-start`, naming the earliest unfinished step rather than blindly repeating `next-step`, per riot-canon's Resume validation.
2. No chosen direction: `/riot-start`.
3. No plan that is `active` and before its `ends` date: `/riot-plan`.
4. Something posted with no result after three days (a `posted` slot with no Results row, or a `ready` slot dated three or more days ago): `/riot-log`.
5. Flat results (calendar-format.md): re-run `/riot-plan`, or `/riot-start` for deep mode if the plan was followed.
6. No calendar, or `filled-through` less than 7 days ahead: `/riot-calendar`.
7. A slot within three days without a `ready` piece: `/riot-draft`, or `/riot-idea` when the slot has no idea.
8. All clear: say so, and say when to come back.

Answer with one command, why, and roughly how long it takes, then offer to run it.

## Outside the path

A specific idea to test is `/riot-idea`; something to write now is `/riot-draft`. Both work at any point.
