import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { validateRepository } from "../scripts/validate-skills.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function writeFile(filePath, content) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, content);
}

// A minimal tree that satisfies every validateRepository check on its own:
// one wrapper skill (riot-draft) and the piece discipline with a reference.
function makeFixture(fixtureName) {
  const fixtureRoot = fs.mkdtempSync(path.join(os.tmpdir(), `riot-validate-${fixtureName}-`));

  writeFile(
    path.join(fixtureRoot, "package.json"),
    JSON.stringify(
      {
        name: "riot-skills",
        version: "0.1.0",
        packageManager: "pnpm@10.28.1",
        scripts: { validate: "node scripts/validate-skills.mjs", test: "node --test", "package:check": "true" },
      },
      null,
      2
    )
  );
  writeFile(path.join(fixtureRoot, "pnpm-lock.yaml"), "lockfileVersion: '9.0'\n");
  writeFile(path.join(fixtureRoot, "CHANGELOG.md"), "# riot-skills\n\n## 0.1.0\n\nFixture release.\n");
  writeFile(
    path.join(fixtureRoot, ".claude-plugin", "plugin.json"),
    JSON.stringify({ name: "riot-skills", version: "0.1.0", skills: ["./skills/marketing/piece", "./skills/marketing/riot-draft"] }, null, 2)
  );
  writeFile(path.join(fixtureRoot, "README.md"), "# riot\n\n[riot-draft](./skills/marketing/riot-draft/SKILL.md) [piece](./skills/marketing/piece/SKILL.md)\n");
  const skill = (name, file, content) => writeFile(path.join(fixtureRoot, "skills", "marketing", name, file), content);
  skill("riot-draft", "SKILL.md", '---\nname: riot-draft\ndescription: Write a draft.\ndisable-model-invocation: true\n---\nCall the Skill tool with "piece".\n');
  skill("riot-draft", "agents/openai.yaml", 'interface:\n  display_name: "Riot draft"\n  short_description: "Write a draft"\npolicy:\n  allow_implicit_invocation: false\n');
  skill("piece", "SKILL.md", '---\nname: piece\ndescription: Write a draft.\n---\nCall the Skill tool with "riot-canon".\n');
  skill("piece", "agents/openai.yaml", 'interface:\n  display_name: "Piece"\n  short_description: "Write a draft"\n');
  skill("piece", "references/post.md", "> canon-version: 2026-09\nRules for one short post.\n");

  return fixtureRoot;
}

test("piece with references/post.md passes", () => {
  const fixtureRoot = makeFixture("post-passes");
  assert.deepEqual(validateRepository(fixtureRoot), []);
});

test("a wrapper with five Skill lines fails", () => {
  const fixtureRoot = makeFixture("five-lines");
  writeFile(
    path.join(fixtureRoot, "skills", "marketing", "riot-draft", "SKILL.md"),
    '---\nname: riot-draft\ndescription: Write a draft.\ndisable-model-invocation: true\n---\n' +
      'Call the Skill tool with "piece".\n'.repeat(5)
  );
  const errors = validateRepository(fixtureRoot);
  assert.ok(errors.some((error) => /maximum is 4/.test(error)), errors.join("\n"));
});

test("an em dash in a reference fails", () => {
  const fixtureRoot = makeFixture("em-dash");
  writeFile(
    path.join(fixtureRoot, "skills", "marketing", "piece", "references", "post.md"),
    "> canon-version: 2026-09\nRules for one short post, hook first \u2014 then the beat.\n"
  );
  const errors = validateRepository(fixtureRoot);
  assert.ok(errors.some((error) => /contains an em-dash/.test(error)), errors.join("\n"));
});

test("sync-plugin-version --check exits non-zero on a marketplace.json version mismatch", () => {
  const fixtureRoot = fs.mkdtempSync(path.join(os.tmpdir(), "riot-sync-mismatch-"));
  writeFile(path.join(fixtureRoot, "package.json"), JSON.stringify({ name: "riot-skills", version: "0.2.0" }, null, 2));
  writeFile(path.join(fixtureRoot, ".claude-plugin", "plugin.json"), JSON.stringify({ name: "riot-skills", version: "0.2.0" }, null, 2));
  writeFile(
    path.join(fixtureRoot, ".claude-plugin", "marketplace.json"),
    JSON.stringify({ name: "riot", plugins: [{ name: "riot-skills", source: "./", version: "0.1.0" }] }, null, 2)
  );
  fs.cpSync(path.join(root, "scripts", "sync-plugin-version.mjs"), path.join(fixtureRoot, "scripts", "sync-plugin-version.mjs"));

  const result = spawnSync(process.execPath, [path.join(fixtureRoot, "scripts", "sync-plugin-version.mjs"), "--check"], {
    encoding: "utf8",
  });
  assert.notEqual(result.status, 0);
});

test("references outside riot-canon and piece fail, as does an unknown format", () => {
  const fixtureRoot = makeFixture("references");
  const stamped = "> canon-version: 2026-09\nRules.\n";
  writeFile(path.join(fixtureRoot, "skills", "marketing", "riot-draft", "references", "post.md"), stamped);
  writeFile(path.join(fixtureRoot, "skills", "marketing", "piece", "references", "podcast.md"), stamped);
  const errors = validateRepository(fixtureRoot);
  assert.ok(errors.some((error) => /only riot-canon and piece may carry references/.test(error)), errors.join("\n"));
  assert.ok(errors.some((error) => /podcast\.md: not a known format/.test(error)), errors.join("\n"));
});
