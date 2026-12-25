import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { KNOWN_FORMATS, parseFrontmatter } from "../scripts/validate-skills.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const skills = path.join(root, "skills/marketing");
const read = (file) => fs.readFileSync(path.join(skills, file), "utf8");
const canon = (name) => read(`riot-canon/references/${name}.md`);

test("the isolated piece critic receives every manifesto section its judgment requires", () => {
  const inputs = canon("cop").split("**Mode: piece.**")[1].split("## What you answer")[0];
  assert.match(inputs, /Direction \(section 5\)/);
  assert.match(inputs, /Rules for pieces \(section 6\)/);
  assert.match(inputs, /intended reader action/);
  assert.match(inputs, /exact draft/);
  assert.match(inputs, /Missing input:/);
  assert.match(read("piece/SKILL.md"), /mode-piece inputs defined in riot-canon's Cop brief/);
});

test("the debate's author selection matches the nine directed objections in the example", () => {
  const stance = read("stance/SKILL.md");
  assert.match(stance, /each of the three unsafe authors receives the other three candidates/);
  assert.match(stance, /decoy author writes none/);
  const objections = fs.readFileSync(path.join(root, "test/fixtures/revise-demo/transcript.md"), "utf8");
  const pairs = [...objections.matchAll(/^### (.+)'s author, on (.+)$/gm)].map((m) => [m[1], m[2]]);
  assert.equal(pairs.length, 9);
  assert.equal(new Set(pairs.map(([author]) => author)).size, 3);
  assert.equal(new Set(pairs.map((pair) => pair.join(" -> "))).size, 9);
  assert.ok(pairs.every(([author, rival]) => author !== rival && !author.includes("Life of the Party")));
});

test("revision refreshes evidence while preserving a recoverable active version", () => {
  const revision = read("stance/SKILL.md").split("## Revise")[1];
  assert.match(revision, /assess sections 1 to 4 individually/);
  assert.match(revision, /working revision's sections in every pack/);
  const checkpoints = canon("checkpoints");
  assert.match(checkpoints, /save its exact contents to `history\/v<base-version>\.md`/);
  assert.match(checkpoints, /base-version \+ 1/);
  assert.match(checkpoints, /never increment the version again/);
  assert.match(checkpoints, /Cancellation archives the checkpoint and leaves the active manifesto unchanged/);
});

test("resumption preserves partial outputs and router recognizes pending revisions", () => {
  const checkpoints = canon("checkpoints");
  assert.match(checkpoints, /next-step: product \| research \| taste \| candidates \| debate \| choose \| commit/);
  assert.match(checkpoints, /skip saved work on resume and request only missing outputs/);
  assert.match(checkpoints, /Save `next-step: commit` before replacing the manifesto/);
  assert.match(read("ask-riot/SKILL.md"), /^ {3}- An unfinished checkpoint: finish it/m);
  assert.match(read("piece/SKILL.md"), /pending revision: draft from the active direction/);
  assert.match(checkpoints, /active manifesto stays in force for pieces until the revision is committed/);
});

test("selection supports the baseline and confirmed merges without fixed loser counts", () => {
  const stance = read("stance/SKILL.md");
  assert.match(stance, /keep the baseline selectable/);
  assert.match(stance, /For a merge, write one coherent Direction/);
  assert.match(stance, /get the builder's confirmation before committing/);
  assert.match(stance, /source candidates as incorporated, not rejected/);
  assert.doesNotMatch(stance, /Section 7 carries the three candidates not chosen/);
});

test("final validation follows creative review and precedes persistence", () => {
  const piece = read("piece/SKILL.md");
  const steps = [...piece.matchAll(/^\d+\. \*\*(Cop read|Validate|Write)\*\*/gm)].map((m) => m[1]);
  assert.deepEqual(steps, ["Cop read", "Validate", "Write"]);
  const checks = canon("final-check");
  assert.match(checks, /every factual product, competitor, metric, quotation, or first-person experience claim/);
  assert.match(checks, /An `unverified` marker is a research gap/);
  assert.match(checks, /character counts per post/);
  assert.match(checks, /validation-status: ready.*all applicable checks pass/);
  assert.match(checks, /validation-status: blocked/);
});

test("review records distinguish corrected drafts and unknown legacy validation", () => {
  const schema = canon("manifesto-format");
  assert.match(schema, /the exact text the Cop read/);
  assert.match(schema, /reviewed draft stays as the Cop read it; later edits show in Cuts/);
  assert.match(schema, /unknown validation status, never inferred ready/);
  assert.match(schema, /adding a numeric suffix when either that piece or its companion review already exists/);
  assert.match(schema, /identified by its path and gets one calendar slot/);
  assert.match(canon("calendar-format"), /Results is append-only/);
});

test("all format references defer changing platform rules to primary-source checks", () => {
  for (const format of KNOWN_FORMATS) {
    const reference = read(`piece/references/${format}.md`);
    assert.match(reference, /official requirements, editorial preferences, and unverified heuristics/);
    assert.match(reference, /final-check\.md/);
  }
  assert.match(canon("final-check"), /current primary sources at use time/);
  assert.match(read("piece/references/launch.md"), /working hosted demo or runnable repository/);
  assert.doesNotMatch(read("piece/references/launch.md"), /link the repo, not a landing page/);
});

test("all reference revisions use one canon stamp", () => {
  const stamps = [];
  for (const skill of fs.readdirSync(skills)) {
    const dir = path.join(skills, skill, "references");
    if (!fs.existsSync(dir)) continue;
    for (const name of fs.readdirSync(dir).filter((name) => name.endsWith(".md"))) {
      stamps.push(fs.readFileSync(path.join(dir, name), "utf8").split("\n")[0]);
    }
  }
  assert.ok(stamps.length > 0);
  assert.equal(new Set(stamps).size, 1);
});

test("a send-back replaces the active pool without discarding its history", () => {
  const checkpoints = canon("checkpoints");
  assert.match(checkpoints, /archive the current candidate pool, objections, verdict and builder feedback/);
  assert.match(checkpoints, /increment `send-backs`, clear the active pool and debate outputs/);
  assert.match(checkpoints, /never silently start another pool/);
});

test("saved steps cannot bypass incomplete debate or commit prerequisites", () => {
  const checkpoints = canon("checkpoints");
  assert.match(checkpoints, /Treat `next-step` as a hint/);
  assert.match(checkpoints, /unique author\/rival objection pairs and Cop verdict/);
  assert.match(checkpoints, /choose checkpoint with seven objections resumes debate/);
  assert.match(read("ask-riot/SKILL.md"), /earliest unfinished step rather than blindly repeating/);
});

test("human-authorship venues branch before generating submission copy", () => {
  const piece = read("piece/SKILL.md");
  const preflight = piece.indexOf("Run the authorship preflight");
  assert.ok(preflight > 0 && preflight < piece.indexOf("3. **First draft**"));
  assert.match(canon("final-check"), /cop-verdict: not-run \(human authorship required\)/);
  assert.match(canon("final-check"), /Do not treat human approval of generated text as human authorship/);
  assert.match(read("piece/references/launch.md"), /prohibit generated post text and generated or AI-edited comments/);
});

test("artifact recovery distinguishes new drafts, resumes and orphan reviews", () => {
  const schema = canon("manifesto-format");
  assert.match(schema, /either that piece or its companion review already exists/);
  assert.match(schema, /On an explicit resume, use the supplied saved path/);
  assert.match(schema, /ask which operation is intended before writing/);
});

test("gates are soft for idea and draft and name the missing rung for plan and calendar", () => {
  assert.match(canon("../SKILL"), /Idea and draft still run: label their output `no direction yet`/);
  assert.match(canon("../SKILL"), /at `stage: none`/);
  for (const name of ["idea", "piece"]) assert.match(read(`${name}/SKILL.md`), /Without a direction rule/);
  assert.match(read("plan/SKILL.md"), /say that start is the missing step and offer to run it/);
  assert.match(read("calendar/SKILL.md"), /say that plan is the missing step and offer to run it/);
  assert.match(read("piece/SKILL.md"), /no verdict in `calendar\.md`: call the Skill tool with "idea" first/);
  assert.match(canon("cop"), /`no direction yet` for Direction and Rules, review without them/);
});

test("ideas get one of four verdicts on five tests, and the Cop stays out", () => {
  const idea = read("idea/SKILL.md");
  for (const word of ["one hook", "promise", "swap", "share", "proof", "needs proof"]) assert.ok(idea.includes(word), word);
  for (const verdict of ["make", "sharpen", "reframe", "drop"]) assert.match(idea, new RegExp(`- \`${verdict}\`:`));
  assert.match(idea, /two angles that might save it/);
  assert.match(idea, /Insisting on a dropped idea is allowed/);
  assert.match(idea, /three ideas/);
});

test("plan, calendar, exports and logging keep their rules", () => {
  const plan = canon("plan-format") + read("plan/SKILL.md");
  assert.match(plan, /Exactly one constraint\. One or two moves\./);
  assert.match(plan, /history\/plan-<starts>\.md/);
  assert.match(plan, /Not a marketing problem/);
  assert.match(plan, /docs\/napkin/);
  const calendar = read("calendar/SKILL.md");
  assert.match(calendar, /Fill 14 days ahead/);
  assert.match(calendar, /a thin week beats filler/);
  assert.match(calendar, /Topping up only extends/);
  assert.match(calendar, /UID `<slot-id>@<product>`, summary `<channel>: <occasion>`/);
  assert.match(calendar, /exports\/calendar\.csv/);
  assert.match(canon("calendar-format"), /\*\*flat\*\* when the verdict is `not working`/);
});

test("teaching is one Why line from the closed list, recorded once", () => {
  const rules = canon("../SKILL").split("## Teaching")[1].split("## Ending a rung")[0];
  assert.match(rules, /one line starting `Why:`, one to three plain sentences/);
  assert.match(rules, /at most two new ones per output/);
  assert.match(rules, /`taught:`/);
  assert.match(rules, /`teach: off`/);
});

test("the router takes the first that applies, in the spec's order", () => {
  const router = read("ask-riot/SKILL.md");
  const steps = [...router.matchAll(/^(\d)\. (.+)$/gm)].map((match) => match[2]);
  assert.equal(steps.length, 8);
  const expected = [/dated today/, /`ready` slot whose day has passed/, /Flat results/, /`posted` slot.*`\/riot-log`/, /Missing groundwork/, /next three days.*`\/riot-draft`, or `\/riot-idea`/, /`\/riot-calendar`/, /All clear/];
  steps.forEach((step, i) => assert.match(step, expected[i]));
  const groundwork = [...router.matchAll(/^ {3}- (.+)$/gm)].map((match) => match[1]);
  assert.equal(groundwork.length, 3);
  [/unfinished checkpoint/, /No chosen direction: `\/riot-start`/, /`\/riot-plan`/].forEach((pattern, i) => assert.match(groundwork[i], pattern));
});

test("the router leaves skipped slots alone and never assumes a past ready slot was posted", () => {
  const router = read("ask-riot/SKILL.md");
  const step = (n) => router.match(new RegExp(`^${n}\\. (.+)$`, "m"))[1];
  assert.match(step(1), /dated today that isn't `posted` or `skipped`/);
  assert.match(step(2), /`ready` slot whose day has passed: ask whether it went out/);
  assert.match(step(4), /^A `posted` slot .*no Results row: `\/riot-log`/);
  assert.doesNotMatch(step(4), /`ready`/);
});

test("a paused calendar gets no post suggestions, and worktrees share the main checkout's files", () => {
  const router = read("ask-riot/SKILL.md");
  assert.match(router, /While `calendar\.md` has `paused`.*skip steps 1, 2, 6 and 7/);
  assert.match(canon("../SKILL"), /offer no draft and no posting/);
  assert.match(canon("../SKILL"), /the docs home is the main checkout's: `git worktree list`/);
});

test("no live text names a removed command", () => {
  const removed = /\/riot-(me|revise|post|article|thread|video|launch)\b|\briot-(me|revise|post|article|thread|video)\b/;
  const readme = fs.readFileSync(path.join(root, "README.md"), "utf8");
  const live = [readme.replace(/^## Coming from v1$[\s\S]*?(?=^## )/m, "")];
  for (const file of ["CLAUDE.md", ".claude-plugin/plugin.json", ".claude-plugin/marketplace.json", "package.json"]) {
    live.push(fs.readFileSync(path.join(root, file), "utf8"));
  }
  for (const file of fs.readdirSync(skills, { recursive: true })) {
    if (/\.(md|yaml)$/.test(file)) live.push(read(file));
  }
  for (const content of live) assert.doesNotMatch(content, removed);
});
