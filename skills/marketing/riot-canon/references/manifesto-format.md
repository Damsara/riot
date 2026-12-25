> canon-version: 2026-12
> The manifesto file format: frontmatter, the nine sections, the piece file, the review record, and how v1 files are read. The only place these are defined.

# Manifesto format

`<docs home>/manifesto.md`, docs home defaulting to `docs/riot`. Frontmatter:

```
---
product: <slug>
stage: none | researched | tasted | chosen
docs-home: docs/riot
direction-version: <n>
depth: quick | deep
teach: on | off
taught: [<concept-id>, ...]
---
```

`depth` is `deep` only after the full debate has run. `teach` starts `on` and `taught` starts `[]`; concept ids come from [concepts.md](concepts.md).

Sections, in this order:

1. **Product**: one paragraph, from the repo, corrected by the builder.
2. **Audience and venues**: who it is for, where they gather, cited; includes verbatim audience complaints with URLs.
3. **Category default**: the banned list. What every competitor says, the tone they share, the formats they use, the words they overuse, cited, or `unverified` at the top. Deep mode covers five to eight competitors; quick mode records what people use instead and a starter list with links.
4. **Taste**: the builder's love / hate / nothing reactions with their one-line why, verbatim; the builder's own phrases (the bar description, the origin story, what annoys them about the category), verbatim. Quick mode holds the one answer about what annoys them.
5. **Direction**: the chosen candidate. Name; enemy; kind of unsafe (derived); the recurring move; three things it can say that competitors cannot; what it is willing to lose (which readers, which kind of comment); the provocation and finding it was built on. A merge accepted in quick mode is marked `assumed`.
6. **Rules for pieces**: one strong opinion per piece; the recurring move appears; at least one of the three things competitors cannot say is the spine; the language reflects the builder's voice without compulsory phrase repetition; the banned list is checked; unslop runs; the Cop is the last creative review, followed by final validation; the practical line.
7. **Rejected candidates**: each with the provocation it was built on and one line on why it lost. Superseded directions land here on revision, with their version number.
8. **Debate minutes**: per deep sitting, the nine objections and the Cop's verdict.
9. **Log**: read for v1 pieces, no longer written. A new manifesto says `Pieces and results are in calendar.md.`

In a `depth: quick` manifesto, a section quick mode skips carries one line, `Not done yet (deep mode).` At `stage: none`, fill what is known and leave the other headings empty.

The manifesto is append-only in spirit. A revision adds a new Direction with the next version number and moves the old one to Rejected; history is never edited.

## Piece file

New pieces are `<docs home>/pieces/<date>-<format>-<slug>.md`, with this header:

```
---
format: <article | post | thread | video | launch | carousel>
occasion: <one line>
direction-version: <n>
cop-verdict: <one line, referring to the reviewed draft>
validation-status: ready | blocked
---
```

With no direction, `direction-version` is `0` and the header adds `label: no direction yet`.

Reserve a unique path, adding a numeric suffix when either that piece or its companion review already exists; update an existing piece only when explicitly revising that piece, after copying it and its review to `history/`. A piece is identified by its path and gets one calendar slot. On an explicit resume, use the supplied saved path or an unambiguous unfinished review record instead of reserving a new path. If a slug alone could mean either new work or resumption, ask which operation is intended before writing, and preserve the existing pair while resolving it.

## Review record

`pieces/<stem>.review.md`, beside its piece. These headings, in this order:

```
## Intent
reader-action: <what the reader should do>
success-signal: <what would show it, from the plan's worked if or targets where one applies>
voice-cue: <one concrete cue, and any repetition kept on purpose>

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

## Checks
<platform, format, authorship and venue checks with sources and checked dates>

## Status
validation-status: ready | blocked
unresolved: <list, or none>
```

- The reviewed draft may carry its own headings (a carousel, an article). It runs from `## Reviewed draft` to the `## Cuts` line.
- Cut `kind`: `rival` (the banned list), `slop` (unslop), `cop` (a Cop fix), `fact` (unsupported). `replaced with` is empty for a plain removal.
- Claim `claim` is exact words from the final text. Claim `status`: `supported`, `unsupported`, `opinion`.
- Any `unsupported` claim means `blocked`.
- The reviewed draft stays as the Cop read it; later edits show in Cuts.
- Table cells write `|` as `\|` and hold no line breaks.

## v1 files

v1 manifestos, pieces, reviews and logs are read as they are and rewritten only when a rung next saves that file, after the exact old version is copied to `history/` (a manifesto: `history/manifesto-before-v2.md`).

- A v1 manifesto has no `depth:` line. At `stage: chosen` it counts as `depth: deep`.
- Its section 5 outcome (audience action, success signal, review point) seeds the first plan's `worked if`.
- Its log lines stay in section 9; [calendar-format.md](calendar-format.md) says how they are copied.
- Pieces with the original four header fields have unknown validation status, never inferred ready. Add current fields only when revalidating or revising them.
- Legacy Rules for pieces keep their product-specific voice and creative choices, but the current canon's rules for evidence, review inputs and final validation apply. Record any conflict in the review.
