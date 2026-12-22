import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

async function read(relativePath) {
  return readFile(path.join(root, relativePath), "utf8");
}

test("the permanent workflow locks interview, local direction-board directions, Anthony's choice, one prototype, plan targets, and production gates", async () => {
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
  assert.match(skill, /`design-pass` is the entry point/i);
  assert.match(skill, /reuse its brief, primary task, difficult case, fixtures, baseline and approval sources/i);
  assert.match(skill, /for small UI changes, use the current design and `design-pass` focused checks/i);
  assert.match(skill, /groups of one to three/i);
  assert.match(skill, /for a new identity, create \*\*three\*\* directions/i);
  assert.match(skill, /show \*\*two or three\*\* layouts when they offer meaningfully different ways/i);
  assert.match(skill, /a clear yes in chat approves the named revision and pattern/i);
  assert.match(skill, /explicit approval on the complete clickable prototype before production implementation/i);
  assert.match(skill, /tester availability never blocks release/i);
  assert.match(skill, /local browser direction board is the default/i);
  for (const [name, text] of Object.entries({ skill, visual, design })) {
    assert.doesNotMatch(text, /stitch/i, `${name} must not route direction work through Stitch`);
  }
  assert.match(skill, /Anthony chooses one direction before the full prototype/i);
  assert.match(skill, /runtime-neutral prototype/i);
  assert.match(skill, /## Frozen design targets/);
  assert.match(skill, /Every implementation section that changes UI must cite that target ID/i);
  assert.match(skill, /must not invent a second visual system/i);
  assert.match(skill, /performance:verify/);
  assert.match(skill, /DESIGN-CANDIDATES\.json/);
  assert.match(interview, /one to three short questions/i);
  assert.match(interview, /Firebase App Hosting Blaze/);
  assert.match(visual, /prototype only the selected direction/i);
  assert.match(visual, /committed project files/i);
  assert.match(visual, /Every implementation section that changes UI must cite that same target ID/i);
  assert.match(assets, /at least five direct/i);
  assert.match(assets, /at least five exact/i);
  assert.match(assets, /best one to three/i);
  assert.match(performance, /50 simultaneous users/i);
  assert.match(performance, /simulated fast mobile networking/i);
  assert.match(performance, /repeat visit/i);
  assert.match(design, /clickable prototype route/i);
  assert.match(design, /Stable target ID/);
  assert.match(design, /UI implementation sections that cite this target ID/);
  assert.match(design, /at least five exact links/i);
  assert.match(quality, /Performance quality/);
  assert.match(quality, /Hosting decision/);
  assert.match(packageJson, /test:design-contract/);
});

test("the hosting interview keeps signed-in static apps off public Spark hosting", async () => {
  const interview = await read("skill/build-polished-apps/references/design-hosting-interview.md");
  assert.match(interview, /static app that needs sign-in or organization-only\/role-based access does not/i);
});

test("the shared first draft preserves compact layouts and folding continuity", async () => {
  const skill = await read("skill/build-polished-apps/SKILL.md");
  const profile = await read("skill/build-polished-apps/assets/first-draft/FIRST-DRAFT.md");
  assert.match(skill, /FIRST-DRAFT\.md#compact-layouts-and-foldables/);
  assert.match(profile, /^## Compact layouts and foldables$/m);
  for (const preference of [
    /compact rows/, /oversized tiles/, /common status once/, /accessible description/,
    /themed experiences/, /both sides/, /clear of the hinge/, /keyboard/,
    /draft, selection, scroll position, focus/, /native simulator/
  ]) assert.match(profile, preference);
});

test("the skill and first draft default to real data within review permissions", async () => {
  const [skill, profile, review] = await Promise.all([
    read("skill/build-polished-apps/SKILL.md"),
    read("skill/build-polished-apps/assets/first-draft/FIRST-DRAFT.md"),
    read("skill/build-polished-apps/assets/page-review/README.md"),
  ]);
  for (const guidance of [skill, profile]) {
    assert.match(guidance, /authorized real data by default in live interfaces, private previews and verification/i);
    assert.match(guidance, /empty or unavailable states/i);
    assert.match(guidance, /synthetic data only in isolated tests/i);
    assert.match(guidance, /sensitive values out of Git, logs/i);
  }
  assert.match(review, /access-controlled reviewer with authorization checked for each viewer/i);
  assert.match(review, /never attach the kit to a production database/i);
});
