---
name: stance
description: Choose a product's marketing direction. Use when the builder wants a direction, says "how do I market this", "what's our angle", "write the manifesto", brings a product with no docs/riot/manifesto.md, asks for the full debate, or asks to revise a direction that stopped working.
---

# Stance

Call the Skill tool with "riot-canon".

You are the chair. Pick the path, in this order:

1. A pending checkpoint: resume its saved step, per riot-canon's checkpoints.md.
2. `stage: researched` or `tasted`: resume **Deep mode** at the next rung.
3. `stage: chosen`: **Revise**.
4. No manifesto, or `stage: none`: **Quick mode**, or **Deep mode** when the builder asks for it. Saved facts are the starting point.

## Quick mode

The default first run: about five minutes, at most three replies from the builder.

1. **Look first**: README, landing copy, package description, recent commits, any marketing files.
2. **Research.** Dispatch a sub-agent with what you found and one job: what people use instead, and a starter banned list with links.
3. **Correct anything.** Meanwhile send one message headed "Correct anything": your drafted product paragraph, audience and alternative, and at most five asks. "Just go" still needs three facts: what it does, who for, what they use today.
4. Ask one open question and keep the answer verbatim: what annoys you about this category?
5. Offer the positioning and three directions inline, each with its enemy, recurring move and what it loses. The builder picks one or merges two. Save a merge as `assumed` and go on without another turn.
6. **Write** the manifesto at `stage: chosen`, `depth: quick`, `direction-version: 1`: sections 1 to 6, the two unpicked directions in section 7, and the skipped-section and log lines riot-canon's manifesto format gives.

Say once that deep mode exists: four directions argued and judged, by running `/riot-start` again. Hand off to plan.

Exit: the manifesto is at `stage: chosen` with all nine headings, and the builder's answer is verbatim in section 4.

## Deep mode

Runs when the builder asks, on a re-run of a chosen manifesto, or when results are flat. It starts from what is already saved and fills only what is missing. Follow riot-canon's checkpoints.md before running the ladder.

1. **Read the product.** README, package description, landing copy, `docs/napkin/*/spec.md` if present, recent commits. Draft section 1 and ask the builder to correct it in one line. If the repo says nothing, ask three things, one per message: what it does, for whom, and instead of what people use today. Save section 1 and its evidence pointers before advancing.
2. **Research.** Dispatch two sub-agents, audience and category, each with the pack and one job: the audience agent returns who it is for, named venues, verbatim complaints, and five or six marketing examples spanning safe to wild; the category agent returns five to eight competitors and the banned list. Accept pasted competitor URLs, audience threads, or reviews first, into both packs. Writes sections 2 and 3, `stage: researched`.
3. **Taste.** One question per message, per canon's rounds. Show each research example, love / hate / nothing plus one line why; then ask the bar description, the origin story, and what annoys the builder about the category, all open, all kept verbatim. Writes section 4, `stage: tasted`.
4. **Candidates.** Write four briefs: the decoy is provocations.md's fixed text; three unsafe briefs built per provocations.md's rule, at least two citing a research finding. Dispatch four author sub-agents, each with the pack and one brief, using provocations.md's author brief template for the section 5 shape. Save the complete candidate pool in the checkpoint before advancing; reuse it on resume.
5. **Debate.** Round one, attack only: each of the three unsafe authors receives the other three candidates and writes one paragraph per rival (nine objections total; the decoy author writes none), the strongest reason the audience ignores it, no defence. Round two, dispatch the Cop in mode debate, per cop.md, with the four candidates and the nine objections. Save each objection and the Cop verdict in the checkpoint before advancing. Writes section 8.
6. **Choose.** One table: name, enemy, kind of unsafe, recurring move, what it loses, the best objection against it, the Cop's verdict. Label the decoy as the safe baseline; recommend a challenger, but keep the baseline selectable. The builder picks one, merges two, or sends all three back once with one line added to every unsafe brief, and rungs 4 to 6 rerun once. Save the choice verbatim. For a merge, write one coherent Direction naming its source candidates, recurring move, and tradeoff; get the builder's confirmation before committing it. Where the Cop scrolled past all four, recommend the send-back and draft its line from the Cop's reasons; the builder may still pick.
7. **Write.** Sections 5 to 8 land; section 6 is written from the choice and section 4. Commit using checkpoints.md, with `stage: chosen` and `depth: deep`. Tell the builder the manifesto's path.

Exit: the manifesto is at `stage: chosen`, `depth: deep`, with all nine sections. Section 7 carries every unchosen candidate, with the decoy labelled when rejected and each unsafe candidate's provocation. A merge records its source candidates as incorporated, not rejected. Section 8 carries the nine objections and the Cop's verdict. Section 4 holds the builder's words verbatim.

## Revise

A re-run on a chosen manifesto, or a direction that stopped working. Say that it takes about twenty minutes and can be cancelled. Read the calendar's Results (and section 9 for v1 pieces) against the plan's `worked if` or its verdict (riot-canon's verdict-format.md), distinguishing measured results from the Cop's prediction. Ask what changed or stopped working only when the request leaves that unclear.

Start a revision checkpoint per checkpoints.md. Inspect current product evidence and assess sections 1 to 4 individually: refresh changed product facts, audience, category research, or taste; preserve unaffected sections. Fill what quick mode skipped. Record the reason and evidence for each refresh or reuse. Use the working revision's sections in every pack. Then run deep rungs 4 to 7. A cancelled revision leaves the active manifesto intact.
