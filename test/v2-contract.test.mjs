import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { KNOWN_FORMATS, parseFrontmatter } from "../scripts/validate-skills.mjs";

// The files other tools parse. Each shape is checked twice: the format
// reference must state it, and the fixture must follow it.
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const home = path.join(root, "test", "fixtures", "v2");
const read = (file) => fs.readFileSync(path.join(home, file), "utf8");
const ref = (file) => fs.readFileSync(path.join(root, "skills/marketing", file), "utf8");
const canon = (name) => ref(`riot-canon/references/${name}.md`);

const DATE = /^\d{4}-\d{2}-\d{2}$/;
const COLUMNS = {
  Channels: ["channel", "role", "rhythm"],
  Slots: ["id", "date", "channel", "format", "occasion", "idea", "piece", "status", "fixed"],
  Targets: ["channel", "signal", "baseline", "target", "agreed", "by", "source"],
  Ideas: ["id", "idea", "verdict", "why", "format", "expires", "status"],
  Results: ["piece", "channel", "link", "measured", "views", "likes", "comments", "shares", "saves", "other", "noticed", "source"],
  Cuts: ["cut", "replaced with", "reason", "kind"],
  Claims: ["claim", "status", "evidence"],
};

// Splits a table row on unescaped pipes, then unescapes.
function cells(line) {
  return line.trim().slice(1, -1).split(/(?<!\\)\|/).map((cell) => cell.trim().replaceAll("\\|", "|"));
}

function table(section, name, columns = COLUMNS[name]) {
  const lines = section.split("\n").filter((line) => line.startsWith("|"));
  assert.deepEqual(cells(lines[0]), columns, `${name} columns`);
  return lines.slice(2).map((line) => {
    const row = cells(line);
    assert.equal(row.length, columns.length, `${name} row width: ${line}`);
    return Object.fromEntries(columns.map((column, i) => [column, row[i]]));
  });
}

// Body of each `## ` section, split on the given headings in order, so that
// headings inside a reviewed draft stay part of it.
function sections(content, headings) {
  const out = {};
  let rest = content;
  let previous;
  for (const heading of headings) {
    const match = rest.match(new RegExp(`^## ${heading}$\\n`, "m"));
    assert.ok(match, `missing heading "## ${heading}"`);
    if (previous) out[previous] = rest.slice(0, match.index);
    rest = rest.slice(match.index + match[0].length);
    previous = heading;
  }
  out[previous] = rest;
  return out;
}

const inFormat = (format, content) => {
  for (const line of content) assert.ok(format.includes(line), `format reference is missing: ${line}`);
};

test("format references state the exact columns", () => {
  const all = canon("plan-format") + canon("calendar-format") + canon("manifesto-format");
  for (const columns of Object.values(COLUMNS)) assert.ok(all.includes(`| ${columns.join(" | ")} |`), columns.join(", "));
});

test("plan.md has the frontmatter, headings, one or two moves and complete Worked if lines", () => {
  inFormat(canon("plan-format"), ["status: active | finished | replaced", "## Holding you back", "## Moves", "## Not doing", "## Channels", "## Targets", "- Worked if: see Targets", "`after the baseline`"]);
  const plan = parseFrontmatter(read("plan.md"));
  assert.deepEqual(Object.keys(plan.fields), ["product", "direction-version", "starts", "ends", "status"]);
  assert.match(plan.fields.starts, DATE);
  assert.match(plan.fields.ends, DATE);
  assert.ok(["active", "finished", "replaced"].includes(plan.fields.status));
  const weeks = (Date.parse(plan.fields.ends) - Date.parse(plan.fields.starts)) / 6048e5;
  assert.ok(weeks >= 4 && weeks <= 6, `plan spans ${weeks} weeks`);
  const body = sections(plan.body, ["Holding you back", "Moves", "Not doing", "Channels", "Targets"]);
  const moves = body.Moves.split(/^### \d+\. .+$/m).slice(1);
  assert.ok(moves.length >= 1 && moves.length <= 2);
  for (const move of moves) {
    assert.match(move, /^- Why: .+\n- Do: .+\n- Worked if: (see Targets|.+ by \d{4}-\d{2}-\d{2}, seen in .+)$/m);
  }
  assert.ok(moves.some((move) => /^- Worked if: see Targets$/m.test(move)), "a post move points at the targets");
  assert.ok(moves.some((move) => /, seen in /.test(move)), "another move keeps free text");
  assert.ok(table(body.Channels, "Channels").length > 0);
  const targets = table(body.Targets, "Targets");
  for (const row of targets) {
    assert.equal(row.signal, "sends");
    assert.match(row.by, DATE);
    if (row.source === "after the baseline") assert.deepEqual([row.baseline, row.target, row.agreed], ["", "", ""]);
    else {
      assert.match(row.baseline, /^\d+\.\d$/);
      assert.match(row.target, /^\d+$/);
      assert.match(row.agreed, DATE);
    }
  }
  const last = Object.fromEntries(targets.map((row) => [row.channel, row]));
  assert.ok(targets.length > Object.keys(last).length, "a changed target is a new row");
  assert.equal(last.linkedin.target, "3");
});

const calendar = () => {
  const parsed = parseFrontmatter(read("calendar.md"));
  const body = sections(parsed.body, ["Slots", "Ideas", "Results"]);
  return {
    fields: parsed.fields,
    slots: table(body.Slots, "Slots"),
    ideas: table(body.Ideas, "Ideas"),
    results: table(body.Results, "Results"),
  };
};

test("calendar.md uses the allowed values, stable ids and resolvable pieces", () => {
  const format = canon("calendar-format");
  const slotStatuses = ["open", "idea", "drafted", "ready", "posted", "skipped"];
  const ideaStatuses = ["backlog", "slotted", "used", "dropped", "expired"];
  const verdicts = ["make", "sharpen", "reframe", "drop", ""];
  for (const value of [...slotStatuses, ...ideaStatuses, ...verdicts.filter(Boolean), ...KNOWN_FORMATS]) {
    assert.ok(format.includes(`\`${value}\``), `calendar-format.md is missing value ${value}`);
  }
  const { fields, slots, ideas, results } = calendar();
  assert.deepEqual(Object.keys(fields), ["product", "hours-per-week", "filled-through", "paused", "paused-why"]);
  assert.match(fields.paused, DATE);
  assert.ok(fields["paused-why"]);
  assert.match(fields["filled-through"], DATE);
  for (const [rows, prefix] of [[slots, "S"], [ideas, "I"]]) {
    for (const row of rows) assert.match(row.id, new RegExp(`^${prefix}-\\d{3}$`));
    assert.equal(new Set(rows.map((row) => row.id)).size, rows.length, "ids are never reused");
  }
  for (const slot of slots) {
    assert.match(slot.date, DATE);
    assert.ok(KNOWN_FORMATS.includes(slot.format), slot.format);
    assert.ok(slotStatuses.includes(slot.status), slot.status);
    assert.ok(["yes", ""].includes(slot.fixed), slot.fixed);
    if (slot.idea) assert.ok(ideas.some((idea) => idea.id === slot.idea), `unknown idea ${slot.idea}`);
    if (slot.piece) assert.ok(fs.existsSync(path.join(home, slot.piece)), slot.piece);
    if (["drafted", "ready", "posted"].includes(slot.status)) {
      const header = parseFrontmatter(read(slot.piece)).fields;
      assert.equal(header.format, slot.format);
      assert.equal(header["validation-status"], slot.status === "drafted" ? "blocked" : "ready");
    }
  }
  for (const idea of ideas) {
    assert.ok(verdicts.includes(idea.verdict), idea.verdict);
    assert.ok(ideaStatuses.includes(idea.status), idea.status);
    if (idea.expires) assert.match(idea.expires, DATE);
  }
  for (const result of results) {
    if (result.measured) assert.match(result.measured, DATE);
    assert.ok(result.source, "every result names its source");
    for (const column of ["views", "likes", "comments", "shares", "saves"]) assert.match(result[column], /^\d*$/);
    if (result.source === "not measured") {
      for (const column of ["measured", "views", "likes", "comments", "shares", "saves"]) assert.equal(result[column], "", column);
    }
  }
  assert.ok(results.some((result) => result.source === "not measured"));
  inFormat(format, ["paused: YYYY-MM-DD", "paused-why:", "`fixed`: `yes`", "a missing column reads as empty", "`not measured`"]);
});

test("the calendar fixture covers escaped pipes, unknown numbers and a repeat measurement", () => {
  assert.match(read("calendar.md"), /\\\|/);
  const { slots, results } = calendar();
  assert.ok(slots.some((slot) => slot.occasion.includes("|")), "escaped pipe survives parsing");
  assert.ok(results.some((result) => result.views === "" && result.likes === ""), "unknown stays empty");
  const measured = results.filter((result) => result.link);
  assert.ok(measured.length > new Set(measured.map((result) => result.piece)).size, "a later measurement is a new row");
});

test("files from before targets, pauses and fixed dates still follow the contract", () => {
  const plan = parseFrontmatter(read("before-targets/plan.md"));
  const moves = sections(plan.body, ["Holding you back", "Moves", "Not doing", "Channels"]).Moves;
  assert.doesNotMatch(moves + plan.body, /see Targets|^## Targets/m);
  const old = parseFrontmatter(read("before-targets/calendar.md"));
  assert.deepEqual(Object.keys(old.fields), ["product", "hours-per-week", "filled-through"]);
  const body = sections(old.body, ["Slots", "Ideas", "Results"]);
  assert.ok(table(body.Slots, "Slots", COLUMNS.Slots.slice(0, -1)).length > 0);
  assert.ok(table(body.Results, "Results").length > 0);
  inFormat(canon("plan-format"), ["A plan without this table stays valid"]);
});

test("verdicts.md has dated entries with allowed verdicts and decisions", () => {
  const format = canon("verdict-format");
  const verdicts = ["working", "not working", "can't tell", "too early"];
  const decisions = ["change opening", "change angle", "redo plan", "two more weeks", "pause posting", "keep posting", "nothing"];
  inFormat(format, [...verdicts, ...decisions, "more like <piece>"].map((value) => `\`${value}\``));
  inFormat(format, ["## 2027-02-03: not working", "- Decided 2027-02-03: change angle", "Riot reads it and writes nothing to it", "at least 6 counted results"]);
  const entries = read("verdicts.md").split(/^(?=## )/m);
  for (const entry of entries) {
    const [heading, ...lines] = entry.trim().split("\n").filter(Boolean);
    const [, verdict] = heading.match(/^## \d{4}-\d{2}-\d{2}: (.+)$/);
    assert.ok(verdicts.includes(verdict), verdict);
    for (const line of lines) {
      assert.match(line, /^- ([a-z]+: |Left out: |Downloads |Decided |Made before the change: )/);
      const piece = line.match(/pieces\/[^ ,]+\.md/)?.[0];
      if (piece) assert.ok(fs.existsSync(path.join(home, piece)), piece);
      const decided = line.match(/^- Decided (.+)$/)?.[1];
      if (decided) {
        const [, value] = decided.match(/^\d{4}-\d{2}-\d{2}: (.+)$/);
        assert.ok(decisions.includes(value) || /^more like pieces\/.+\.md$/.test(value), value);
      }
    }
  }
});

test("v1 manifesto and log are still readable and were copied, not moved", () => {
  const v1 = read("history/manifesto-before-v2.md");
  const fields = parseFrontmatter(v1).fields;
  assert.equal(fields.stage, "chosen");
  assert.equal(fields.depth, undefined);
  const log = v1.split(/^## 9\. Log$/m)[1].split("\n").filter((line) => line.startsWith("- "));
  const copied = calendar().results.filter((result) => result.source === "v1 log");
  assert.equal(copied.length, log.length);
  for (const [i, line] of log.entries()) {
    const link = line.match(/piece: \[[^\]]+\]\(([^)]+)\)/)?.[1];
    if (link) {
      assert.equal(copied[i].piece, link);
      assert.ok(fs.existsSync(path.join(home, link)));
    } else {
      assert.ok(line.includes(copied[i].piece.split(" ")[0]));
    }
    assert.equal(copied[i].noticed, line.split("result: ")[1] ?? "");
  }
  assert.ok(read("manifesto.md").includes(v1.split(/^## 9\. Log$/m)[1]), "originals stay in section 9");
  inFormat(canon("manifesto-format"), ["history/manifesto-before-v2.md", "counts as `depth: deep`"]);
  inFormat(canon("calendar-format"), ["`source` `v1 log`", "leaving the originals"]);
});

test("v2 manifestos carry depth, teach and taught ids from the concept list", () => {
  const ids = [...canon("concepts").matchAll(/^\| `([a-z-]+)` \|/gm)].map((match) => match[1]);
  for (const file of ["manifesto.md", "quick-manifesto.md"]) {
    const { fields } = parseFrontmatter(read(file));
    assert.ok(["quick", "deep"].includes(fields.depth));
    assert.ok(["on", "off"].includes(fields.teach));
    for (const id of fields.taught.slice(1, -1).split(",").map((x) => x.trim()).filter(Boolean)) assert.ok(ids.includes(id), id);
  }
  assert.ok(read("quick-manifesto.md").includes("## 8. Debate minutes\nNot done yet (deep mode)."));
});

test("concepts.md is a closed list of 15 to 20 ideas, and every solid one has a source", () => {
  const rows = canon("concepts").split("\n").filter((line) => line.startsWith("| `")).map(cells);
  assert.ok(rows.length >= 15 && rows.length <= 20, `${rows.length} concepts`);
  assert.equal(new Set(rows.map(([id]) => id)).size, rows.length);
  for (const [id, meaning, evidence, source] of rows) {
    assert.ok(meaning, id);
    assert.ok(["solid", "rule of thumb"].includes(evidence), `${id}: ${evidence}`);
    if (evidence === "solid") assert.match(source, /^https:\/\//, id);
  }
});

const REVIEW = ["Intent", "Reviewed draft", "Cuts", "Cop", "Claims", "Checks", "Status"];
const reviews = () => fs.readdirSync(path.join(home, "pieces")).filter((file) => file.endsWith(".review.md"));

test("every v2 review record has the fixed sections, values and exact quotes", () => {
  const format = canon("manifesto-format");
  inFormat(format, [...REVIEW.map((heading) => `## ${heading}`), "`rival`", "`slop`", "`cop`", "`fact`", "`supported`, `unsupported`, `opinion`"]);
  const statuses = [];
  for (const file of reviews()) {
    const content = read(`pieces/${file}`);
    if (!content.startsWith("## Intent")) continue; // v1 record
    const body = sections(content, REVIEW);
    const piece = read(`pieces/${file.replace(".review.md", ".md")}`);
    for (const cut of table(body.Cuts, "Cuts")) assert.ok(["rival", "slop", "cop", "fact"].includes(cut.kind));
    for (const key of ["stopped-at", "scrolled-at"]) {
      const words = body.Cop.match(new RegExp(`^${key}: (.+)$`, "m"))[1];
      if (words !== "none") assert.ok(body["Reviewed draft"].includes(words), `${file}: ${key} is not in the draft`);
    }
    const claims = table(body.Claims, "Claims");
    for (const claim of claims) {
      assert.ok(["supported", "unsupported", "opinion"].includes(claim.status));
      assert.ok(piece.includes(claim.claim), `${file}: claim is not in the final text: ${claim.claim}`);
    }
    const status = body.Status.match(/^validation-status: (ready|blocked)$/m)[1];
    assert.match(body.Status, /^unresolved: .+$/m);
    if (claims.some((claim) => claim.status === "unsupported")) assert.equal(status, "blocked");
    assert.equal(parseFrontmatter(piece).fields["validation-status"], status);
    statuses.push(status);
  }
  assert.ok(statuses.includes("ready") && statuses.includes("blocked"));
});

test("the carousel piece has a caption and 4 to 8 slides with exactly their kind's fields", () => {
  const kinds = {
    statement: ["headline", "sub"],
    number: ["number", "label", "sub"],
    chat: ["title", "messages"],
    card: ["label", "text", "footer"],
    list: ["headline", "items"],
    end: ["headline", "sub", "action"],
  };
  const reference = ref("piece/references/carousel.md");
  for (const [kind, fields] of Object.entries(kinds)) inFormat(reference, [`| \`${kind}\` | ${fields.join(", ")} |`]);
  const file = fs.readdirSync(path.join(home, "pieces")).find((name) => /carousel.*(?<!review)\.md$/.test(name));
  const piece = parseFrontmatter(read(`pieces/${file}`));
  const body = sections(piece.body, ["Caption", "Slides"]);
  assert.ok(body.Caption.trim());
  const parts = body.Slides.split(/^### (\d+)\. ([a-z]+)$/m).slice(1);
  const slides = [];
  for (let i = 0; i < parts.length; i += 3) slides.push({ number: Number(parts[i]), kind: parts[i + 1], text: parts[i + 2] });
  assert.ok(slides.length >= 4 && slides.length <= 8);
  assert.deepEqual(slides.map((slide) => slide.number), slides.map((_, i) => i + 1));
  for (const { kind, text } of slides) {
    const lines = text.trim().split("\n");
    const at = lines.findIndex((line) => /^(messages|items):$/.test(line));
    const head = at < 0 ? lines : lines.slice(0, at + 1);
    assert.deepEqual(head.map((line) => line.split(":")[0]), kinds[kind], kind);
    if (kind === "chat") {
      const messages = lines.slice(at + 1);
      for (const message of messages) assert.match(message, /^[^:]+: .+$/);
      assert.ok(messages.some((message) => message.startsWith("me: ")));
    }
    if (kind === "list") for (const item of lines.slice(at + 1)) assert.match(item, /^- .+$/);
  }
  assert.deepEqual(new Set(slides.map((slide) => slide.kind)), new Set(Object.keys(kinds)));
});

test("no em-dashes in the v2 fixtures", () => {
  for (const file of fs.readdirSync(home, { recursive: true })) {
    const full = path.join(home, file);
    if (fs.statSync(full).isFile()) assert.ok(!fs.readFileSync(full, "utf8").includes("\u2014"), file);
  }
});
