import assert from "node:assert/strict";
import { test } from "node:test";

import {
  normalizeHostingAnswers,
  recommendHosting,
  renderHostingDecision,
} from "../skill/build-polished-apps/assets/hosting-recommendation/hosting-recommender.mjs";

function answers(overrides = {}) {
  return {
    appType: "full-stack",
    access: "organization-only",
    needsAuthentication: true,
    needsDatabase: true,
    needsUploads: false,
    needsBackgroundJobs: false,
    needsEmail: false,
    needsAI: false,
    needsRealtime: false,
    needsCustomDomain: false,
    dailyVisits: 500,
    peakConcurrentUsers: 50,
    scheduledBurst: false,
    primaryUserRegion: "Las Vegas and the western United States",
    secondaryUserRegions: [],
    dataSensitivity: "personal",
    availabilityRequirement: "best-effort",
    coldStartTolerance: "measure-then-warm",
    publicContentFreshness: "minutes",
    monthlyBudgetUsd: 25,
    existingStack: [],
    migrationBenefit: "none",
    publicHostingApproved: true,
    ...overrides,
  };
}

test("the representative 500-visit full-stack app receives the Firebase Blaze default", () => {
  const result = recommendHosting(answers());
  assert.equal(result.recommendation.provider, "Firebase App Hosting");
  assert.equal(result.recommendation.plan, "Blaze");
  assert.equal(result.recommendation.runtime.minInstances, 0);
  assert.equal(result.recommendation.runtime.maxInstances, 3);
  assert.equal(result.recommendation.runtime.concurrency, 80);
  assert.equal(result.recommendation.runtime.memoryMiB, 512);
  assert.equal(result.recommendation.runtime.keepWarm, "measure-then-warm");
  assert.deepEqual(result.costPolicy.alertThresholdsUsd, [5, 10, 20, 25]);
  assert.equal(result.services.authentication, true);
  assert.equal(result.services.ai, false);
  assert.match(result.recommendation.runtime.regionPolicy, /Las Vegas/);
  assert.match(result.recommendation.deploymentMethod, /Firebase App Hosting/);
  assert.match(result.recommendation.expectedCostBand, /\$0–\$25/);
  assert.match(result.recommendation.caching.publicContent, /s-maxage=300/);
});

test("a high-burst full-stack app raises the tested ceiling without forcing a warm instance", () => {
  const result = recommendHosting(
    answers({ peakConcurrentUsers: 80, scheduledBurst: true }),
  );
  assert.equal(result.recommendation.runtime.maxInstances, 10);
  assert.equal(result.recommendation.runtime.minInstances, 0);
});

test("a truly static app stays on Firebase Hosting Spark", () => {
  const result = recommendHosting(
    answers({
      appType: "static",
      access: "public",
      needsAuthentication: false,
      needsDatabase: false,
    }),
  );
  assert.equal(result.recommendation.provider, "Firebase Hosting");
  assert.equal(result.recommendation.plan, "Spark");
});

test("a static shell with backend services does not receive the Spark-only recommendation", () => {
  for (const requirement of [
    "needsDatabase",
    "needsUploads",
    "needsBackgroundJobs",
    "needsEmail",
    "needsAI",
    "needsRealtime",
  ]) {
    const result = recommendHosting(
      answers({
        appType: "static",
        access: "public",
        needsAuthentication: false,
        needsDatabase: false,
        [requirement]: true,
      }),
    );
    assert.equal(result.recommendation.provider, "Firebase App Hosting", requirement);
    assert.equal(result.recommendation.plan, "Blaze", requirement);
  }
});

test("an existing Vercel and Supabase app is preserved without a clear migration benefit", () => {
  const result = recommendHosting(
    answers({
      existingStack: ["Next.js", "Vercel", "Supabase"],
      migrationBenefit: "none",
    }),
  );
  assert.equal(result.recommendation.provider, "Vercel + Supabase");
  assert.match(result.recommendation.reason, /migration has no documented/i);
});

test("sensitive local work remains private until public hosting is approved", () => {
  const result = recommendHosting(
    answers({
      appType: "local-private",
      access: "single-person",
      dataSensitivity: "sensitive-local",
      publicHostingApproved: false,
    }),
  );
  assert.equal(result.recommendation.provider, "Local service with Tailscale");
  assert.equal(result.recommendation.runtime.bindAddress, "127.0.0.1");
  assert.equal(result.recommendation.runtime.publicExposure, false);
});

test("missing interview answers fail closed and the Markdown handoff contains the settings", () => {
  assert.throws(
    () => normalizeHostingAnswers({}),
    /appType/,
  );
  const incomplete = answers();
  delete incomplete.needsUploads;
  assert.throws(
    () => normalizeHostingAnswers(incomplete),
    /needsUploads must be answered yes or no/,
  );
  const markdown = renderHostingDecision(recommendHosting(answers()));
  assert.match(markdown, /# Hosting Decision/);
  assert.match(markdown, /Firebase App Hosting/);
  assert.match(markdown, /\$5, \$10, \$20, \$25/);
  assert.match(markdown, /Automatic shutdown:\*\* No/);
  assert.match(markdown, /Expected monthly cost band/);
});

test("a static app that needs sign-in or restricted access does not get public Spark hosting", () => {
  for (const extra of [
    { access: "public", needsAuthentication: true },
    { access: "organization-only", needsAuthentication: false },
  ]) {
    const result = recommendHosting(
      answers({ appType: "static", needsDatabase: false, ...extra }),
    );
    assert.notEqual(result.recommendation.plan, "Spark", JSON.stringify(extra));
  }
});

test("the recommender CLI still runs when launched through a symlinked folder", async () => {
  const { mkdtemp, symlink, rm } = await import("node:fs/promises");
  const { tmpdir } = await import("node:os");
  const { execFileSync } = await import("node:child_process");
  const nodePath = await import("node:path");
  const { fileURLToPath } = await import("node:url");
  const assetsDir = nodePath.resolve(
    nodePath.dirname(fileURLToPath(import.meta.url)),
    "../skill/build-polished-apps/assets/hosting-recommendation",
  );
  const dir = await mkdtemp(nodePath.join(tmpdir(), "hosting-link-"));
  try {
    const link = nodePath.join(dir, "linked");
    await symlink(assetsDir, link);
    const output = execFileSync(process.execPath, [
      nodePath.join(link, "hosting-recommender.mjs"),
      nodePath.join(link, "questionnaire.example.json"),
    ]).toString();
    assert.match(output, /\S/);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});
