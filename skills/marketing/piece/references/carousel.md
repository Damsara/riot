> canon-version: 2026-12
> Rules for one swipeable carousel on Instagram, TikTok, or LinkedIn: the piece shape, slide kinds, platform limits, and what each platform punishes.

Reference tables are research snapshots, not live verification. Before marking a piece ready, apply riot-canon's final-check.md to distinguish official requirements, editorial preferences, and unverified heuristics. The canon stamp dates this document revision, not a recheck of every external claim.

# carousel

## Format question

Ask which platform: Instagram, TikTok, or LinkedIn.

## Piece shape

```
## Caption
<text>

## Slides
### 1. statement
headline: ...
sub: ...
```

Each slide is `### <number>. <kind>`, then its fields, one per line, with an unused field left empty.

| Kind | Fields |
|---|---|
| `statement` | headline, sub |
| `number` | number, label, sub |
| `chat` | title, messages |
| `card` | label, text, footer |
| `list` | headline, items |
| `end` | headline, sub, action |

`messages:` is followed by one `name: text` line per message, with `me` as the name for the reader's own. `items:` is followed by one `- item` line each.

## Draft rules

1. Slide 1 is the hook and stands alone in a grid: one line of at most ten words, about the reader.
2. Slide 2 pays for the swipe. It turns or answers slide 1; setting the scene belongs nowhere.
3. One idea per slide, read in two seconds: a headline under ten words, a `sub` under twelve, or a chat of two to four short messages.
4. Each slide leaves something open that the next one closes. Cover a slide with your thumb; if the rest still works, it goes.
5. Pick the kind the idea already is: something people typed is `chat`, one figure is `number`, something handed to the reader is `card`, things that belong together are `list`, and `statement` is for a line strong enough to stand alone. Change kind at least twice.
6. The slide before `end` is the turn, the one people screenshot.
7. `end` lands the idea in one line and asks for one thing.
8. 4 to 8 slides. Take the fewest that hold the idea.
9. The caption adds what the slides leave out, in one to three short sentences. Its first line works alone.
10. Write the words and pick each kind; drawing the slides is another tool's job. A carousel is ready as copy, with rendering recorded as a remaining check.
11. Apply riot-canon's final-check.md evidence rules to the caption and every slide; keep internal evidence in the review record.

## Instagram

Limits below are what Meta documents for publishing through its API. Limits in the app itself are `unverified`: the help pages did not load for checking.

| Rule | Value | Source (checked 2026-12-25) |
|---|---|---|
| Items per carousel | Up to 20 | https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-user/media |
| Image | JPEG, 8 MB maximum, aspect ratio 4:5 to 1.91:1, width 320 to 1440 pixels | https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-user/media |
| Cropping | All images are cropped to match the first, default 1:1 | https://developers.facebook.com/docs/instagram-platform/content-publishing/ |
| Caption | 2,200 characters, 30 hashtags, 20 @ tags | https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-user/media |

## TikTok

Limits below are what TikTok documents for its Content Posting API. Limits in the app itself and a recommended image size are `unverified`.

| Rule | Value | Source (checked 2026-12-25) |
|---|---|---|
| Photos per post | Up to 35 | https://developers.tiktok.com/doc/content-posting-api-reference-photo-post |
| Title | 90 UTF-16 runes | https://developers.tiktok.com/doc/content-posting-api-reference-photo-post |
| Description (the caption) | 4,000 UTF-16 runes | https://developers.tiktok.com/doc/content-posting-api-reference-photo-post |
| Image | WebP or JPEG, up to 1080p, 20 MB per photo | https://developers.tiktok.com/doc/content-posting-api-media-requirements |

## LinkedIn

A LinkedIn carousel is an uploaded document. These rows were carried over from the 2026-10 research and not rechecked.

| Rule | Value | Source |
|---|---|---|
| File and page caps | 100 MB max file size, 300 pages max, PPT/PPTX/DOC/DOCX/PDF; PDF is the recommended format for upload reliability | https://www.linkedin.com/help/linkedin/answer/a518909 |
| Page size | Every page must share one uniform size | https://www.linkedin.com/help/linkedin/answer/a518909 |
| Recommended dimensions | 1080x1080 square, or 1080x1350 portrait (4:5) | https://www.decktopus.com/blog/linkedin-carousel-size-dimensions |
| Video/animation | Any embedded video or animation renders as a static image | https://www.linkedin.com/help/linkedin/answer/a518909 |

## What gets you punished

- A first slide that does not earn the swipe: the rest is never seen.
- Padding past the idea's natural length.
- Engagement bait (comment-to-unlock asks, "agree?" prompts) and bought or coordinated engagement.
