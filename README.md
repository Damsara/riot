# riot

Marketing skills for coding agents, for people who build products and have never done marketing. Riot takes you from a product to a direction, a one-page plan, a two-week calendar and finished drafts. It tells you straight when an idea is weak, and explains the marketing behind a step once, in plain words.

Riot writes markdown files and calendar exports in your repo. It never posts and never calls a platform API.

## The journey

1. **Start.** Riot reads your repo, looks up what people use instead, asks you to correct what it drafted, and offers three directions. About five minutes. Run it again later for the full debate: four directions argued and judged.
2. **Plan.** One page covering 4 to 6 weeks: the one thing holding you back, one or two moves, and how you will know they worked.
3. **Calendar.** Two weeks of slots that fit the hours you will really keep. Export to `.ics` or `.csv`.
4. **Idea.** "I want to make a video about X" gets a verdict: make it, sharpen it, reframe it or drop it.
5. **Draft.** A post, article, thread, video script, launch post or carousel, with a review record showing what was cut and why, and which claims have evidence. A draft with an unsupported claim is marked blocked.
6. **Log.** Paste the link, any numbers and one thing you noticed. Then back to the calendar.

Nobody is blocked from writing: idea and draft work before you have a direction, and say so on their output.

## Seven commands

| Command | Use it for |
|---|---|
| [`/ask-riot`](./skills/marketing/ask-riot/SKILL.md) | Not sure what to do next. Reads your files and names one command. |
| [`/riot-start`](./skills/marketing/riot-start/SKILL.md) | Choose a direction. Re-run to change it. |
| [`/riot-plan`](./skills/marketing/riot-plan/SKILL.md) | Make or revise the one-page plan. |
| [`/riot-calendar`](./skills/marketing/riot-calendar/SKILL.md) | Fill the next two weeks, or export them. |
| [`/riot-idea`](./skills/marketing/riot-idea/SKILL.md) | Test an idea before you make it. |
| [`/riot-draft`](./skills/marketing/riot-draft/SKILL.md) | Get a finished draft. |
| [`/riot-log`](./skills/marketing/riot-log/SKILL.md) | Record how something you posted did. |

Each command runs a skill that also fires on its own when you ask in plain words:

| Skill | What it does |
|---|---|
| [`stance`](./skills/marketing/stance/SKILL.md) | Chooses and revises the direction. |
| [`plan`](./skills/marketing/plan/SKILL.md) | Writes the plan. |
| [`calendar`](./skills/marketing/calendar/SKILL.md) | Fills slots, exports, logs results. |
| [`idea`](./skills/marketing/idea/SKILL.md) | Judges ideas. |
| [`piece`](./skills/marketing/piece/SKILL.md) | Drafts, cuts, checks and records. |
| [`riot-canon`](./skills/marketing/riot-canon/SKILL.md) | The shared rules and file formats. |

## Your files

Everything sits under `docs/riot`: `manifesto.md` (product, audience, direction), `plan.md`, `calendar.md`, `verdicts.md` (written by a publishing app), `pieces/` (drafts and review records), `history/` (earlier versions) and `exports/`. The shapes are fixed so other tools can read them.

## Coming from v1

Your v1 manifesto, pieces, reviews and log are read as they are. Nothing is rewritten until riot next saves that file, and the old version goes to `history/` first. The first calendar run copies your log into Results.

| v1 | v2 |
|---|---|
| `/riot-me` | `/riot-start` |
| `/riot-revise` | `/riot-start` again |
| `/riot-post`, `/riot-article`, `/riot-thread`, `/riot-video`, `/riot-launch` | `/riot-draft` |

## Install

Two ways in, pick one.

**Claude Code plugin** (managed, auto-updating):

```bash
/plugin marketplace add Damsara/riot
/plugin install riot-skills@riot
```

**skills.sh** (editable copies; Claude Code, Cursor, Codex, Copilot and others):

```bash
npx riot-skills
```

## What riot will not do

No false claims about the product, no fabricated reviews, testimonials, or press quotes, no attacks on private individuals. These get a builder banned from the venues where their audience is.

## Develop this repository

```bash
pnpm install --frozen-lockfile
pnpm validate
pnpm test
pnpm package:check
```

The automated tests check skill contracts, file formats, routing, references and fixtures. They do not execute a model or establish audience effectiveness. The [vibecheck transcript](./examples/vibecheck/transcript.md), the [real-agent runs](./examples/agent-runs/transcript.md) and the [workflow scenarios](./examples/workflow-regressions.md) are v1 examples; there is no v2 run on record yet.

Every behaviour-changing branch adds a changeset (`pnpm changeset`; package `riot-skills`): patch for wording or pruning, minor for a new skill or rung, major for a removed or renamed skill. `pnpm version` rolls the next release's changesets into `CHANGELOG.md`.

## License

MIT
