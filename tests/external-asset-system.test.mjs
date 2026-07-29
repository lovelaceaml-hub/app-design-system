import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

async function read(relativePath) {
  return readFile(path.join(projectRoot, relativePath), "utf8");
}

test("the external asset catalog is complete and fail-closed", async () => {
  const catalog = JSON.parse(
    await read(
      "skill/build-polished-apps/assets/external-assets/source-catalog.json",
    ),
  );
  const packageJson = JSON.parse(await read("package.json"));

  assert.equal(catalog.version, 1);
  assert.match(catalog.reviewedOn, /^\d{4}-\d{2}-\d{2}$/);
  assert.equal(catalog.policy.cost, "free-first");
  assert.equal(catalog.policy.externalWrites, "explicit-request-only");
  assert.equal(
    catalog.policy.paidGeneration,
    "never-without-Anthony-approval",
  );
  assert.equal(catalog.policy.candidateLinksPerRelevantCategory, 5);
  assert.equal(catalog.policy.auditionFinalistsMaximum, 3);

  const requiredSources = new Set([
    "21st-dev",
    "react-bits",
    "motion-primitives",
    "motion",
    "iconify",
    "lottiefiles",
    "undraw",
    "pexels",
    "unsplash",
    "google-fonts",
  ]);
  const ids = catalog.sources.map((source) => source.id);
  assert.equal(new Set(ids).size, ids.length, "source ids must be unique");
  assert.deepEqual(new Set(ids), requiredSources);

  for (const source of catalog.sources) {
    assert.match(source.url, /^https:\/\//, `${source.id} needs an HTTPS URL`);
    assert.match(
      source.currentTermsUrl,
      /^https:\/\//,
      `${source.id} needs current terms`,
    );
    assert.ok(source.categories.length > 0, `${source.id} needs categories`);
    assert.ok(source.platforms.length > 0, `${source.id} needs platforms`);
    assert.ok(source.cost, `${source.id} needs a cost rule`);
    assert.ok(source.licenseMode, `${source.id} needs a license rule`);
    assert.ok(source.shipRule, `${source.id} needs a shipping rule`);
  }

  const twentyFirst = catalog.sources.find(
    (source) => source.id === "21st-dev",
  );
  assert.equal(twentyFirst.currentTermsUrl, "https://21st.dev/terms");
  assert.equal(twentyFirst.pricingUrl, "https://21st.dev/pricing");
  assert.match(twentyFirst.shipRule, /visible link/i);

  const reactBits = catalog.sources.find(
    (source) => source.id === "react-bits",
  );
  assert.match(reactBits.shipRule, /copyright and permission notice/i);
  assert.match(reactBits.shipRule, /sell, sublicense, or redistribute/i);
  assert.match(packageJson.scripts.test, /test:system/);
  assert.match(packageJson.scripts["test:system"], /test:asset-system/);

  const [skill, procedure, contract, setupGuide] = await Promise.all([
    read("skill/build-polished-apps/SKILL.md"),
    read("skill/build-polished-apps/references/external-asset-system.md"),
    read(
      "skill/build-polished-apps/assets/project-contracts/ASSET-SOURCES.md",
    ),
    read("docs/SETUP-GUIDE.md"),
  ]);

  assert.match(skill, /external-asset-system\.md/);
  assert.match(skill, /paid generation/i);
  assert.ok(
    skill.indexOf("record every selected external item") <
      skill.indexOf("run `design:approve`"),
    "Asset evidence and license review must happen before design:approve",
  );
  assert.match(procedure, /21st search/);
  assert.match(procedure, /reduced-motion/i);
  assert.match(procedure, /untrusted input/i);
  assert.match(procedure, /at least five exact/i);
  assert.match(procedure, /best one to three/i);
  assert.match(contract, /Local project path/);
  assert.match(contract, /Motion fallback/);
  assert.match(contract, /Dependency \/ privacy review/);
  assert.match(contract, /Exact item or code version/);
  assert.match(
    contract,
    /Copy the complete section below for every external asset/,
  );
  assert.match(setupGuide, /Claude and Codex share/);
  assert.match(setupGuide, /never publish/i);
});
