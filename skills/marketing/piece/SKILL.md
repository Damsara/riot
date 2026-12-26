---
name: piece
description: Write a finished draft. Use when the builder wants a post, article, thread, video script, launch post or carousel, says "write a post about", "draft the launch", "tweet this", or asks to draft a calendar slot.
---

# piece

Call the Skill tool with "riot-canon".

## Format

Take the format from the builder's words, else from the calendar slot; ask only when neither settles it or they conflict. Load its rules from this table. A missing reference is a missing dependency: name the file and stop before drafting.

| Format | Reference |
|---|---|
| post | [references/post.md](references/post.md) |
| article | [references/article.md](references/article.md) |
| thread | [references/thread.md](references/thread.md) |
| video | [references/video.md](references/video.md) |
| launch | [references/launch.md](references/launch.md) |
| carousel | [references/carousel.md](references/carousel.md) |

## The loop

1. **Read** the manifesto, the plan, the calendar and any checkpoint. A pending revision: draft from the active direction and say a revision is open. No chosen direction: draft anyway, per riot-canon's Without a direction rule, skipping the checks that need one. An idea with no verdict in `calendar.md`: call the Skill tool with "idea" first.
2. Establish the occasion, required facts, intended reader action, and success signal. Infer what the request and slot already supply; ask at most two bundled questions for missing information, plus the format question if needed. Read the last five pieces that exist, noting repeated hooks, phrases, and arguments. Record unavailable history as a gap. Run the authorship preflight in riot-canon's final-check.md before step 3; a required human-authorship handoff skips to step 9 with the blocked status and reason defined there.
3. **First draft**. Openings first: write six first lines, each a different way in, and keep the one the reader in section 2 would stop on. Then draft from it, fast, in the Direction's voice: carry the recurring move, land one strong opinion, use section 4's voice without recycling a recent hook, and quote or echo an audience complaint from section 2 where it fits. Hold it to What good looks like.
4. **Banned-list pass**: cut or rewrite every sentence that could sit on a competitor's page, against section 3. Note each change for the review's Cuts as `rival`.
5. **Positive check**: the recurring move is present, one of the three things competitors cannot say is the spine, the language reflects section 4, the piece serves the intended reader action, and it meets What good looks like. Record one concrete voice cue and any repetition deliberately retained. If a check fails, return to step 3 once; a second failure records an unresolved creative check and continues as a blocked draft.
6. **Unslop**: run riot-canon's bundled unslop pass as a hard step. Note each change as `slop`.
7. **Cop read**: dispatch a sub-agent with the mode-piece inputs defined in riot-canon's Cop brief. Save the exact reviewed draft and verdict, then make one round of fixes on the lines it named, noted as `cop`. The Cop is the last creative review; the final validation below may correct factual or mechanical defects, noted as `fact` where a claim was unsupported.
8. **Validate** the final text using riot-canon's final-check.md reference.
9. **Write** the piece and review record per riot-canon's manifesto-format.md. Then, per calendar-format.md, set the slot's `piece` path and status: `ready`, or `drafted` when blocked. Verify all three exist; resume an interrupted write by repairing what is missing, without a second slot.

## What good looks like

The test for every format: the reader sends it to one person they can name.

- **One moment.** One person at one time, such as 11pm on a Tuesday with the bin still inside. Write the moment and let the reader find the theme.
- **The opening is about the reader.** They recognise themselves first and learn who is talking later.
- **Sayable.** Every line is one somebody would say across a table.
- **Exact beats big.** A street, a time, a message somebody typed. One exact detail does the work of three adjectives.
- **Leave the last step to them.** Stop one line before the explanation. The part the reader works out is the part they send.
- **Show it once.** The product turns up in the scene, doing its job, one time. Rules, options and prices live on the website.
- **Every line moves.** Delete a line and read again. If nobody would miss it, it stays out.
- **End on the strongest line.** The last line is the one they repeat. An ask is one thing they can do now.

| Weak | Strong | What changed |
|---|---|---|
| Never forget bin day again. | You heard the truck from bed. | A rival could sign the first. The second already happened to the reader. |
| Shared houses struggle with chores. | Four people live here. Nobody knows whose week it is. | A theme became a kitchen. |
| Our app sends a reminder the night before. | One text, at seven. Then we leave you alone. | A feature became a promise with an opinion in it. |

## Exit

The piece and review record exist, one calendar slot points at the piece, and `validation-status` is recorded. Only a draft with all final checks passed is ready; unresolved evidence or constraints produce a blocked draft with named gaps. The verdict identifies the reviewed draft, not an endorsement of later edits.
