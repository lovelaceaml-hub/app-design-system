import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

async function read(relativePath) {
  return readFile(path.join(root, relativePath), "utf8");
}

test("the permanent workflow requires a clickable model, short interview, hosting record, and performance gate", async () => {
  const [skill, interview, visual, assets, performance, design, quality, packageJson] = await Promise.all([
    read("skill/build-polished-apps/SKILL.md"),
    read("skill/build-polished-apps/references/design-hosting-interview.md"),
    read("skill/build-polished-apps/references/visual-workflow.md"),
    read("skill/build-polished-apps/references/external-asset-system.md"),
    read("skill/build-polished-apps/references/performance-quality.md"),
    read("skill/build-polished-apps/assets/project-contracts/DESIGN.md"),
    read("skill/build-polished-apps/assets/project-contracts/UI-QUALITY-REPORT.md"),
    read("package.json"),
  ]);
  const contracts = await readdir(
    path.join(root, "skill/build-polished-apps/assets/project-contracts"),
  );

  assert.equal(contracts.filter((name) => name.endsWith(".md")).length, 6);
  assert.ok(contracts.includes("HOSTING-DECISION.md"));
  assert.match(skill, /groups of one to three/i);
  assert.match(skill, /clickable/i);
  assert.match(skill, /performance:verify/);
  assert.match(skill, /DESIGN-CANDIDATES\.json/);
  assert.match(interview, /one to three short questions/i);
  assert.match(interview, /Firebase App Hosting Blaze/);
  assert.match(visual, /complete clickable model/i);
  assert.match(assets, /at least five direct/i);
  assert.match(assets, /at least five exact/i);
  assert.match(assets, /best one to three/i);
  assert.match(performance, /50 simultaneous users/i);
  assert.match(performance, /simulated fast mobile networking/i);
  assert.match(performance, /repeat visit/i);
  assert.match(design, /Clickable prototype route/);
  assert.match(design, /at least five exact links/i);
  assert.match(quality, /Performance quality/);
  assert.match(quality, /Hosting decision/);
  assert.match(packageJson, /test:design-contract/);
});
