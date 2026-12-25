# riot: repo invariants

Skills live under `skills/marketing/<name>/SKILL.md` with `agents/openai.yaml` beside each. Only `riot-canon` and `piece` carry `references/`: `riot-canon` freely, `piece` exactly one `references/<format>.md` per format. Draft skills incubate in `skills/in-progress/<name>/`: never listed in the README, never in `plugin.json`, never announced in a changeset until promoted.

The contract for files other tools parse (`manifesto.md`, `plan.md`, `calendar.md`, `verdicts.md`, review records, carousel pieces) is `docs/specs/riot-v2.md`. Headings, column names and allowed values are exact; change the format reference, the fixtures in `test/fixtures/v2/` and the contract tests together.

## Skill rules

- Every `SKILL.md` has `name` (lowercase-hyphen, matching its folder) and a single-line `description` under 1536 chars.
- **Disciplines** (`riot-canon`, `stance`, `plan`, `calendar`, `idea`, `piece`) are model-invoked: no `disable-model-invocation`; the description is a routing rule with trigger phrases, one trigger per distinct branch. Every discipline except `riot-canon` opens with `Call the Skill tool with "riot-canon"`.
- **Wrappers** (`riot-start`, `riot-plan`, `riot-calendar`, `riot-idea`, `riot-draft`, `riot-log`) and the **router** (`ask-riot`) are user-invoked: `disable-model-invocation: true`, a human-facing one-line description, and `policy.allow_implicit_invocation: false` in `agents/openai.yaml`. Each wrapper body is one Skill tool call. A wrapper that grows content is a bug; move the content into the discipline it wraps.
- Dependencies are written as `Call the Skill tool with "<name>"`, one skill per call. Never a bare `/name` of a discipline, never a `../` path into another skill's folder. Commands the human types are written `/riot-<rung>`.
- Sub-agents are dispatched with the words "dispatch a sub-agent" and no harness-specific agent or tool names. Every fan-out states its sequential fallback.
- File shapes, round rules, pack rules, teaching and the end-of-rung hand-off are defined once in `riot-canon`; disciplines point there and never restate them.
- User-facing text uses plain words. Riot's coined terms stay in skill text.

## Canon rules

- Every `references/*.md` opens with `> canon-version: YYYY-MM` plus a one-line purpose. All reference files carry the same stamp; refreshing the canon changes the stamp on every file.
- Distilled principles are paraphrased with attribution, never verbatim excerpts.
- A platform limit carries its source URL and checked date, or is marked `unverified`. A concept is `solid` only with a source URL that supports it.
- Every markdown link to a relative path resolves to a file that exists.

## The practical line

No false claims about the product, no fabricated reviews or testimonials, no attacks on private individuals. Every skill that writes public-facing content checks a piece against this line before it writes it.

## Quality bar (run on every skill edit)

- **No-op hunt**: delete any sentence the model already obeys by default; delete whole sentences, do not trim words.
- **Single source of truth**: each rule, cap, and format lives in exactly one file.
- **Leading words**: one pretrained concept (manifesto, provocation, recurring move, the Cop) over a spelled-out list.
- **Positive phrasing**: say what to do; a prohibition drags the forbidden behaviour into context.
- **Checkable exits**: every discipline's Exit names a completion criterion the agent can verify (manifesto stage written, every `Worked if` complete, review record saved).
- **Examples are the test**: after editing a skill, judge whether the change would have improved the affected transcript under `examples/`. Transcripts labelled v1 are history; keep the label.

## Sync rules

- Every promoted skill has a linked entry in the top-level `README.md`. Typed skills carry the `/` prefix; auto-firing ones do not.
- `ask-riot` routes by what the files hold. Whenever a wrapper is added, renamed, or removed, re-sync the router.
- `.claude-plugin/plugin.json` lists exactly the promoted set; run `claude plugin validate . --strict` after touching either manifest.
- This repo is public: examples and fixtures use invented products.
- No em-dashes anywhere in the repo. Rewrite with a comma, colon, period, or parentheses.
- Every behaviour-changing branch adds a changeset (`pnpm changeset`; package `riot-skills`): patch = wording or pruning, minor = new skill or new rung, major = removed or renamed skill.
- Releasing: `GITHUB_TOKEN=$(gh auth token) pnpm version`, commit, `git tag v<version>`, `gh release create v<version>` with the new CHANGELOG section as notes, then `npm publish`. Installed users pick up the release via `npx skills update` or the plugin's auto-update.
