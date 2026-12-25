> canon-version: 2026-12
> Check the exact final draft for supported claims, usable format, and outcome before marking it ready.

# Final check

Read this after the Cop's edits. Record the reviewed draft, original verdict, cuts, claims and checks in the review record defined in [manifesto-format.md](manifesto-format.md). A verdict belongs to that saved draft. Fix factual and mechanical defects here without a stylistic smoothing pass; any changed claim is checked again.

## Authorship preflight

Before drafting, check the target venue's current primary rules for generated or AI-edited text. Record the source and checked date. If those rules require human-authored text, produce an internal planning handoff containing product evidence and eligibility checks, not a proposed submission or rewritten comment. Save it using the normal piece/review paths with `validation-status: blocked`, `cop-verdict: not-run (human authorship required)`, and the unresolved human-authorship requirement. Skip the creative loop; label the body "Internal planning handoff"; the review record's reviewed draft, `stopped-at` and `scrolled-at` are `none`. Do not treat human approval of generated text as human authorship. If authorship rules cannot be checked, record the gap and keep any draft blocked.

## Evidence

For every factual product, competitor, metric, quotation, or first-person experience claim, add a Claims row: status `supported` with the repository path, observed result, builder statement, or source URL and what it establishes, or `unsupported`. Plans are labelled as plans. A generated question does not prove questions never repeat; a synthetic demo does not establish a real customer event. Opinions get status `opinion` and need no manufactured citation.

Remove unsupported factual claims, narrow them to supported scope, or ask for the missing evidence. An `unverified` marker is a research gap, not permission to put a disputed fact into ready copy. Preserve exact quotations and attribution. Apply the canon's practical line to the final text.

## Platform and format

Treat reference tables as dated research. Classify each applicable constraint in the record as official requirement, Riot editorial preference, or unverified performance heuristic. Verify consequential platform limits, disclosures and venue eligibility against current primary sources at use time, recording URL and checked date. Heuristics can guide experiments, not claims of compliance. If a required source is unavailable, record the unresolved check and keep the draft blocked.

Check the final text or file, not the earlier draft: character counts per post (using the platform's counting rules), required metadata/disclosures, source attribution, canonical URL when cross-posting, thread boundaries, and video shot durations and total runtime as applicable. A carousel is copy, not rendered slides: record rendering and upload as a remaining check under Checks. That check alone does not block it. Keep internal evidence notes outside publishable copy while retaining citations or disclosures the publication needs.

## Outcome and status

Confirm the positive checks from piece remain satisfied after editing and the intended reader action is supported, whether by a useful explanation, demonstration, or appropriate CTA. Review the last five available pieces (calendar slots, `pieces/`, v1 log) for repeated hooks and arguments; retain a repeated brand phrase only deliberately. The Cop's response is a hypothesis about attention; actual outcomes are recorded later as Results rows.

Set `validation-status: ready` only when all applicable checks pass. Otherwise save `validation-status: blocked` and the unresolved checks. Completion here creates a local draft and record, not a publication or proof of audience success.
