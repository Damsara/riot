> canon-version: 2026-12
> Rules for a launch post on Product Hunt, Show HN, a subreddit, or Indie Hackers: the venue check, per-venue draft rules, and what each venue punishes.

Reference tables are research snapshots, not live verification. Before marking a piece ready, apply riot-canon's final-check.md to distinguish official requirements, editorial preferences, and unverified heuristics. The canon stamp dates this document revision, not a recheck of every external claim.
# launch

## Format question

Ask which venue: Product Hunt, Show HN, a subreddit, or Indie Hackers.

## The venue check

riot-canon's venues.md is the rule table; this file does not duplicate it. Check the piece row by row against riot-canon's venues.md and rewrite any line that breaks a rule. A Reddit row marked second-hand is verified against the subreddit's own rules page before the piece ships.

## Authorship

Checked 2026-10-16: [HN guidelines](https://news.ycombinator.com/newsguidelines.html) prohibit generated post text and generated or AI-edited comments. Show HN project eligibility does not override that rule. Apply riot-canon's authorship preflight and provide an internal planning handoff for a human-written submission. Recheck the primary guidelines at use time.

## Draft rules

1. Show HN: link the most direct usable experience, such as a working hosted demo or runnable repository; the human author should explain how and why it was built in their own first comment.
2. Product Hunt: the tagline is under sixty characters; the first comment is the founder story, not a feature list.
3. Reddit: the post is a story without a link; a link goes in the comments only if the subreddit allows it.
4. Indie Hackers: the piece carries real numbers and what went wrong, not just what worked.

## The venue-check record

The review record's Checks section carries one of these per rule checked:

```
Venue: <name>
Rule: <the rule from venues.md>
Line checked: <the piece's line>
Result: passes | rewritten to "<the new line>"
```

## What gets you punished

- Show HN: soliciting upvotes, comments, or friends to promote it; a landing page, sign-up wall, waitlist, newsletter, fundraiser, or minor version bump gets recategorized or killed as off-topic; coordinated voting patterns are suppressed by the ring detector before the front page.
- Product Hunt: paid hunters or traffic, self-promotion in comments, and vote rings or bought votes get the launch delisted or unfeatured.
- Reddit: exceeding the informal one-in-ten self-promotion ratio, a standalone promotional post outside a subreddit's designated thread, and a bare link with no explanation all get removed or downvoted.
- Indie Hackers: a post that exists only to promote, with no learning or discussion angle, gets removed or buried; on the r/indiehackers offshoot, an MRR or revenue claim with no proof gets removed.
