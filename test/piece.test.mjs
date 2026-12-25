import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { KNOWN_FORMATS, parseFrontmatter } from "../scripts/validate-skills.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const piece = path.join(root, "skills", "marketing", "piece");
const fixtures = path.join(root, "test", "fixtures");
const body = () => parseFrontmatter(fs.readFileSync(path.join(piece, "SKILL.md"), "utf8")).body;
const reference = (format) => fs.readFileSync(path.join(piece, "references", `${format}.md`), "utf8");

function logLines(file) {
  const section = fs.readFileSync(path.join(fixtures, file), "utf8").split(/^## 9\. Log$/m)[1] ?? "";
  return section.split(/\r?\n/).filter((line) => line.trim().startsWith("-"));
}

test("piece opens with the riot-canon call and names its steps", () => {
  const firstInstruction = body()
    .split(/\r?\n/)
    .map((line) => line.trim())
    .find((line) => line && !line.startsWith("#"));
  assert.equal(firstInstruction, 'Call the Skill tool with "riot-canon".');
  for (const word of ["banned", "unslop", "cop", "calendar"]) assert.ok(body().toLowerCase().includes(word), word);
});

test("piece carries exactly one reference per format and routes each one", () => {
  const files = fs.readdirSync(path.join(piece, "references")).sort();
  assert.deepEqual(files, KNOWN_FORMATS.map((format) => `${format}.md`).sort());
  const routes = [...body().matchAll(/^\| (\w+) \| \[references\/(\w+)\.md\]\(references\/\w+\.md\) \|$/gm)];
  assert.deepEqual(routes.map((route) => route[1]).sort(), [...KNOWN_FORMATS].sort());
  for (const [, format, file] of routes) assert.equal(file, format);
  for (const format of KNOWN_FORMATS) assert.ok(reference(format).includes("## Format question"), format);
});

test("format rules that survived the move from v1", () => {
  assert.match(reference("article"), /three title options/);
  assert.match(reference("article").toLowerCase(), /listicle/);
});

// v1 pieces and logs stay readable.
for (const [format, slug] of [
  ["post", "feature-launch"],
  ["article", "why-we-built-it"],
  ["thread", "feature-launch"],
  ["video", "feature-launch"],
  ["launch", "show-hn"],
]) {
  const directory = `${format === "post" ? "piece" : format}-demo`;

  test(`the v1 ${format} demo piece carries the four original header fields`, () => {
    const parsed = parseFrontmatter(fs.readFileSync(path.join(fixtures, directory, `2026-09-28-${format}-${slug}.md`), "utf8"));
    assert.ok(parsed);
    for (const key of ["format", "occasion", "direction-version", "cop-verdict"]) assert.ok(parsed.fields[key], key);
  });

  test(`the v1 ${format} demo log gains exactly one line at v1`, () => {
    const before = logLines("manifesto.md");
    const after = logLines(`${directory}/manifesto-after.md`);
    assert.equal(after.length, before.length + 1);
    assert.match(after.at(-1), new RegExp(`\\b${format}\\b`));
    assert.match(after.at(-1), /\bv1\b/);
  });
}

test("the v1 video and launch demos keep their shot table and venue record", () => {
  const video = fs.readFileSync(path.join(fixtures, "video-demo", "2026-09-28-video-feature-launch.md"), "utf8");
  for (const column of ["On screen", "Said aloud", "Seconds"]) assert.ok(video.includes(column));
  const launch = fs.readFileSync(path.join(fixtures, "launch-demo", "transcript.md"), "utf8");
  for (const pattern of [/Venue: Show HN/, /Rule: /, /Line checked: /, /Result: rewritten to/]) assert.match(launch, pattern);
});
