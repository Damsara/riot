# Live state workflow acceptance, 2026-10-16

> **v1 example.** Recorded against riot 0.x.

This agent loaded CLAUDE.md, stance, riot-revise, riot-canon, ask-riot, and the checkpoint, manifesto-format, Cop, provocation and leading-words references. Skill calls were implemented by reading the named local files. The agent then performed the workflow on actual files in `/tmp/riot-live-state`, with every artifact copied into [artifacts](artifacts). No production skill was edited by this agent and nothing was published.

These are agent-driven executions, not a runtime implementation of Riot. Python scripts record the exact text authored by the agent and perform actual checkpoint, snapshot, replacement, archive and assertion operations. They are not independent agent evaluations. Author and Cop roles used sequential execution in this one context, with no isolated sub-agents. Synthetic user choices and revised product/research inputs are clearly labelled TEST INPUT and were saved before dependent actions. Existing fixture research and Cop outputs were reused where the case required saved work. None is newly verified audience evidence.

## Results

| Case | Result | Evidence |
|---|---|---|
| Four saved candidates, nine objections, saved Cop; interrupted choice | PASS: ask only choice; no pool/debate regeneration or file changes | [Question and table](artifacts/resume-nine/01-response.md), [byte comparisons](artifacts/resume-nine/02-verification.json) |
| Saved choose with only seven objections, before fix | FAIL under literal saved-step routing: prematurely asks choice with missing Cop cells. This is an instruction ambiguity, not proof every agent would fail | [Unrepaired output](artifacts/resume-seven/01-response-before-recovery.md), [unchanged baseline](artifacts/resume-seven/02-verification.json) |
| Same seven-objection input, after parent added Resume validation | PASS: rewind to debate, generate only two missing keyed objections, run Cop, then ask choice. All four candidates and seven prior objections preserved byte for byte | [Loaded new rule](artifacts/resume-seven-after-fix/01-loaded-checkpoint-rules.md), [initial response](artifacts/resume-seven-after-fix/02-resume-response.md), [new objections](artifacts/resume-seven-after-fix/04-missing-objections-output.md), [Cop](artifacts/resume-seven-after-fix/05-cop-output.md), [checks](artifacts/resume-seven-after-fix/08-verification.json) |
| Personal calendar becomes team approvals | PASS for state handling: sections 1 to 3 refresh; section 4 partially reused with new audience taste; new packs use team approvals. Active v1 stays usable and unchanged while pending | [Input](artifacts/revision-commit/01-user-input.md), [assessment/checkpoint](artifacts/revision-commit/02-checkpoint-started.md), [author pack](artifacts/revision-commit/10-author-pack.md) |
| Cancel revision | PASS: unique cancelled archive; no pending checkpoint; original manifesto unchanged | [Cancellation input](artifacts/revision-cancel/05-user-input.md), [checks](artifacts/revision-cancel/06-cancel-verification.json) |
| Commit revision | PASS for persistence: v2, full old Direction superseded, prior rejected history and log retained, exact v1 snapshot | [Confirmed input](artifacts/revision-commit/17-choice-test-input.md), [pre-replacement checkpoint](artifacts/revision-commit/18-checkpoint-before-replacement.md), [v2](artifacts/revision-commit/docs/riot/manifesto.md), [checks](artifacts/revision-commit/21-recovery-verification.json) |
| Crash after manifesto replacement, before archive | PASS: separate recovery execution compared actual to intended, archived checkpoint, kept version 2 and identical manifesto hash | [Interrupted file](artifacts/revision-commit/20-manifesto-after-replacement-before-crash.md), [recovery checks](artifacts/revision-commit/21-recovery-verification.json) |
| Merge two candidates | PASS: coherent direction, source candidates, recurring move and loss written; confirmation requested; no commit until explicitly seeded confirmation; sources incorporated, not rejected | [Merge question](artifacts/merge/02-merge-confirmation-question.md), [pending check](artifacts/merge/04-pending-verification.json), [confirmed input](artifacts/merge/05-confirmed-choice-test-input.md), [final checks](artifacts/merge/07-verification.json) |
| Choose safe baseline despite Cop | PASS: selected baseline becomes v1 Direction; three unsafe candidates rejected; baseline absent from rejection section | [Explicit choice](artifacts/baseline/05-confirmed-choice-test-input.md), [manifesto](artifacts/baseline/docs/riot/manifesto.md), [checks](artifacts/baseline/07-verification.json) |

## Chronological action record

1. Read skills and existing `cop-dry-run`, `manifesto`, `stance-demo`, and `revise-demo` fixtures.
2. Ran `python3 /tmp/riot-live-state/seed.py`. Created six isolated cases and baseline hashes, copying existing fixtures. [Exact setup](artifacts/seed.py), [seed hashes](artifacts/00-seed-hashes.json).
3. Ran `python3 /tmp/riot-live-state/resume.py`. Authored and saved nine-objection and seven-objection choice outputs under the original saved-step interpretation. Preserved seven-objection failure before any workaround. [Exact execution](artifacts/resume.py).
4. Ran `python3 /tmp/riot-live-state/revision-start.py`. Snapshotted v1, created revision checkpoints, assessed sections individually, checked active hash, then executed explicit cancellation in a separate fixture. [Exact execution](artifacts/revision-start.py).
5. Parent reported a targeted checkpoint/router change. This agent did not edit those skills.
6. Ran `python3 /tmp/riot-live-state/revision-finish.py`. Saved synthetic research and taste inputs, authored new candidates, nine objections and Cop sequentially, saved synthetic confirmed choice/outcome, saved commit checkpoint, replaced active manifesto, and stopped at injected crash boundary before archiving. [Exact actions and authored text](artifacts/revision-finish.py).
7. Reloaded changed checkpoint rules. Ran `python3 /tmp/riot-live-state/finish.py` as a separate execution. Re-read interrupted files, compared intended result, verified history/log/version, archived only after verification. Also executed merge confirmation and safe-baseline commits. [Exact execution](artifacts/finish.py).
8. Reloaded changed ask-riot. Ran `python3 /tmp/riot-live-state/seven-after-fix.py` from the preserved original seven-objection checkpoint. Rewound to debate, authored only the two missing outputs, completed Cop, then presented choice. [Exact rerun](artifacts/seven-after-fix.py).
9. Executed `shasum -a 256` on original, snapshot, post-replacement, recovered, and cancelled files, then copied artifacts to this directory. [Actual shell hash output](artifacts/99-shell-hashes.txt).

## Failure and minimal fix

Original ask-riot said to name the saved next step and stance said an active checkpoint resumes that step. A choose checkpoint with seven objections therefore produces a premature choice question if read literally. General instructions to request missing outputs suggested a safer interpretation but did not explicitly override the cursor. Minimal fix: treat cursor as a hint, validate the unique author/rival pairs and Cop verdict, rewind to the earliest missing prerequisite, and preserve all valid outputs. Parent implemented that rule; the same preserved input then produced debate-first behavior and nine unique pairs.

## Boundaries and remaining ambiguities

- Revision research was explicitly seeded synthetic test material. This run checks changed-product propagation, preservation, choices and persistence, not live competitor research quality or venue truth. Candidate statements of comparative exclusivity were deliberately marked unverified. The resulting test manifesto is not a publishable marketing certification.
- The original VibeCheck fixture has broad unsupported competitive/platform assertions, and its safe baseline includes category-banned wording. Reusing it tests the safe-baseline choice branch but does not validate those claims. A practical-line factual review before public writing remains necessary.
- The revision fixture is legacy: its old success signal/review point is absent and its old debate is prose, with incomplete candidate provenance. Those historical limitations were preserved, not reconstructed. Fresh v2 received all nine keyed objections and an explicit synthetic outcome/review point.
- New taste questions are stored as separate message entries in one transcript artifact; they were not sent to the real user. The synthetic answers are test inputs, not approvals from the human using Codex.
- No commit-recovery defect was observed. The crash was an intentional stop between two real file executions, not a killed process. No concurrent writer, changed-base conflict, or hardware durability guarantee was tested.
