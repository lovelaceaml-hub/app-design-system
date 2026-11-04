#!/usr/bin/env node

import { realpathSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { readFile, writeFile } from "node:fs/promises";
import process from "node:process";
import { pathToFileURL } from "node:url";

const APP_TYPES = new Set([
  "static",
  "full-stack",
  "real-time",
  "offline-first",
  "ai-heavy",
  "local-private",
]);
const ACCESS_TYPES = new Set([
  "public",
  "organization-only",
  "role-based",
  "single-person",
]);
const SENSITIVITY_TYPES = new Set([
  "ordinary",
  "personal",
  "sensitive-local",
  "regulated",
]);
const AVAILABILITY_TYPES = new Set([
  "best-effort",
  "business-hours",
  "always-on",
]);
const PUBLIC_FRESHNESS = new Set([
  "no-public-content",
  "seconds",
  "minutes",
  "hours",
  "daily",
]);

function invariant(condition, message) {
  if (!condition) throw new Error(message);
}

function finiteNonNegative(value, field) {
  const number = Number(value);
  invariant(Number.isFinite(number) && number >= 0, `${field} must be a non-negative number.`);
  return number;
}

function requiredBoolean(input, field) {
  invariant(typeof input[field] === "boolean", `${field} must be answered yes or no.`);
  return input[field];
}

export function normalizeHostingAnswers(input) {
  invariant(input && typeof input === "object" && !Array.isArray(input), "Hosting answers must be an object.");
  invariant(APP_TYPES.has(input.appType), `appType must be one of: ${[...APP_TYPES].join(", ")}.`);
  invariant(ACCESS_TYPES.has(input.access), `access must be one of: ${[...ACCESS_TYPES].join(", ")}.`);
  invariant(
    SENSITIVITY_TYPES.has(input.dataSensitivity),
    `dataSensitivity must be one of: ${[...SENSITIVITY_TYPES].join(", ")}.`,
  );
  invariant(
    typeof input.primaryUserRegion === "string" && input.primaryUserRegion.trim(),
    "primaryUserRegion is required.",
  );
  invariant(
    ["accept", "avoid", "measure-then-warm"].includes(input.coldStartTolerance),
    "coldStartTolerance must be accept, avoid, or measure-then-warm.",
  );
  invariant(
    AVAILABILITY_TYPES.has(input.availabilityRequirement),
    `availabilityRequirement must be one of: ${[...AVAILABILITY_TYPES].join(", ")}.`,
  );
  invariant(
    PUBLIC_FRESHNESS.has(input.publicContentFreshness),
    `publicContentFreshness must be one of: ${[...PUBLIC_FRESHNESS].join(", ")}.`,
  );
  invariant(Array.isArray(input.existingStack), "existingStack must be an array, including an empty array when there is no existing stack.");
  invariant(
    ["none", "clear", "unknown"].includes(input.migrationBenefit),
    "migrationBenefit must be none, clear, or unknown.",
  );
  const existingStack = input.existingStack.map((item) => String(item).toLowerCase());
  return {
    ...input,
    dailyVisits: finiteNonNegative(input.dailyVisits, "dailyVisits"),
    peakConcurrentUsers: finiteNonNegative(input.peakConcurrentUsers, "peakConcurrentUsers"),
    monthlyBudgetUsd: finiteNonNegative(input.monthlyBudgetUsd, "monthlyBudgetUsd"),
    primaryUserRegion: input.primaryUserRegion.trim(),
    secondaryUserRegions: Array.isArray(input.secondaryUserRegions)
      ? input.secondaryUserRegions.map((item) => String(item).trim()).filter(Boolean)
      : [],
    existingStack,
    scheduledBurst: requiredBoolean(input, "scheduledBurst"),
    publicHostingApproved: requiredBoolean(input, "publicHostingApproved"),
    migrationBenefit: input.migrationBenefit,
    needsAuthentication:
      requiredBoolean(input, "needsAuthentication") ||
      input.access === "organization-only" ||
      input.access === "role-based",
    needsDatabase: requiredBoolean(input, "needsDatabase"),
    needsUploads: requiredBoolean(input, "needsUploads"),
    needsBackgroundJobs: requiredBoolean(input, "needsBackgroundJobs"),
    needsEmail: requiredBoolean(input, "needsEmail"),
    needsAI: requiredBoolean(input, "needsAI") || input.appType === "ai-heavy",
    needsRealtime: requiredBoolean(input, "needsRealtime") || input.appType === "real-time",
    needsCustomDomain: requiredBoolean(input, "needsCustomDomain"),
  };
}

function commonPerformance() {
  return {
    lcpP75Ms: 2500,
    inpP75Ms: 200,
    clsP75: 0.1,
    cachedTtfbP75Ms: 300,
    dynamicTtfbP95Ms: 800,
    primaryDataP75Ms: 1500,
    initialJavaScriptWarningBytes: 300 * 1024,
    initialTransferWarningBytes: 2 * 1024 * 1024,
    representativeConcurrentUsers: 50,
  };
}

function commonCostPolicy() {
  return {
    alertThresholdsUsd: [5, 10, 20, 25],
    manualReviewAtUsd: 25,
    automaticShutdown: false,
  };
}

function firebaseCostBand(answers) {
  if (answers.dailyVisits <= 500 && answers.monthlyBudgetUsd <= 25) {
    return "$0–$25/month initially; usage-based and not a guarantee";
  }
  return `Usage-based; measure against the $${answers.monthlyBudgetUsd}/month budget`;
}

function publicCachePolicy(freshness) {
  const policies = {
    "no-public-content": "no-store; no safely shared public content is currently declared",
    seconds: "public, max-age=0, s-maxage=30, stale-while-revalidate=30",
    minutes: "public, max-age=0, s-maxage=300, stale-while-revalidate=600",
    hours: "public, max-age=0, s-maxage=3600, stale-while-revalidate=3600",
    daily: "public, max-age=0, s-maxage=86400, stale-while-revalidate=604800",
  };
  return policies[freshness];
}

export function recommendHosting(rawAnswers) {
  const answers = normalizeHostingAnswers(rawAnswers);
  const staticHostingEligible =
    answers.appType === "static" &&
    !answers.needsAuthentication &&
    !answers.needsDatabase &&
    !answers.needsUploads &&
    !answers.needsBackgroundJobs &&
    !answers.needsEmail &&
    !answers.needsAI &&
    !answers.needsRealtime;
  const preserveVercelSupabase =
    answers.existingStack.includes("vercel") &&
    answers.existingStack.includes("supabase") &&
    answers.migrationBenefit !== "clear";
  const privateLocal =
    (answers.appType === "local-private" ||
      answers.dataSensitivity === "sensitive-local" ||
      answers.dataSensitivity === "regulated") &&
    !answers.publicHostingApproved;

  let recommendation;
  if (privateLocal) {
    recommendation = {
      provider: "Local service with Tailscale",
      plan: "Local/private",
      architecture: "Loopback-only application with authenticated Tailscale access",
      reason:
        "The data boundary is more important than public convenience; no public host is approved.",
      deploymentMethod:
        "Run locally on loopback; expose only through an authenticated Tailscale device or Serve configuration.",
      expectedCostBand:
        "$0 hosting cost with the existing Mac and eligible Tailscale plan",
      runtime: {
        bindAddress: "127.0.0.1",
        publicExposure: false,
        keepWarm: true,
      },
      caching: {
        privateContent: "no-store",
        publicContent: publicCachePolicy(answers.publicContentFreshness),
        fingerprintedAssets: "public, max-age=31536000, immutable",
      },
      upgradeTriggers: [
        "Public or organization-wide access is explicitly approved.",
        "The Mac can no longer provide the required availability.",
      ],
    };
  } else if (preserveVercelSupabase) {
    recommendation = {
      provider: "Vercel + Supabase",
      plan: "Preserve the existing authorized plans",
      architecture: "Next.js on Vercel with Supabase authentication and Postgres",
      reason:
        "The existing architecture is proven and migration has no documented speed, security, reliability, or cost benefit.",
      deploymentMethod:
        "Preserve the repository’s existing protected-preview and production deployment workflow.",
      expectedCostBand:
        "Existing plan cost plus metered overages; verify current organization-use terms before release",
      runtime: {
        regionPolicy: `Keep compute and Supabase co-located near ${answers.primaryUserRegion}.`,
        minInstances: "provider-managed",
        maxInstances: "provider-managed",
        concurrency: "provider-managed",
        memoryMiB: "provider-managed",
        keepWarm: "measure first; change provider settings only when measured cold starts fail",
      },
      caching: {
        privateContent: "private, no-store",
        publicContent: publicCachePolicy(answers.publicContentFreshness),
        fingerprintedAssets: "public, max-age=31536000, immutable",
      },
      upgradeTriggers: [
        "Current plan limits block deploys, functions, bandwidth, collaboration, or organization use.",
        "Measured production response time fails after application-level optimization.",
      ],
    };
  } else if (staticHostingEligible) {
    recommendation = {
      provider: "Firebase Hosting",
      plan: "Spark",
      architecture: "Static or client-rendered PWA on Firebase Hosting CDN",
      reason: "No paid server runtime is required, so the free static-hosting path is sufficient.",
      deploymentMethod:
        "Build the production artifact and deploy it with the Firebase CLI or an approved repository integration.",
      expectedCostBand:
        "$0 while the app remains within Spark quotas and uses no Blaze-only product",
      runtime: {
        regionPolicy: "Global CDN",
        minInstances: 0,
        maxInstances: 0,
        concurrency: "not applicable",
        memoryMiB: "not applicable",
        keepWarm: false,
      },
      caching: {
        privateContent: "no-store",
        publicContent: publicCachePolicy(answers.publicContentFreshness),
        fingerprintedAssets: "public, max-age=31536000, immutable",
      },
      upgradeTriggers: [
        "The app needs server rendering, protected server code, paid Firebase products, or higher quotas.",
        "Bandwidth or storage exceeds the current free allowance.",
      ],
    };
  } else {
    const burstCapacity =
      answers.peakConcurrentUsers > 50 || answers.scheduledBurst ? 10 : 3;
    recommendation = {
      provider: "Firebase App Hosting",
      plan: "Blaze",
      architecture: "Full-stack React/Next.js with Firebase Authentication and Firestore",
      reason:
        "This is Anthony's full-stack default and provides managed deployment, Cloud CDN, authentication, database, and automatic scaling without requiring a paid design or hosting tool.",
      deploymentMethod:
        "Connect the private GitHub repository to Firebase App Hosting with protected preview and production branches.",
      expectedCostBand: firebaseCostBand(answers),
      runtime: {
        regionPolicy: `Choose the closest jointly supported App Hosting and Firestore region to ${answers.primaryUserRegion}.`,
        minInstances: 0,
        maxInstances: burstCapacity,
        concurrency: 80,
        memoryMiB: 512,
        keepWarm:
          answers.coldStartTolerance === "avoid"
            ? "measure immediately; set minInstances to 1 only if the speed gate fails"
            : "measure-then-warm",
      },
      caching: {
        privateContent: "private, no-store",
        publicContent: publicCachePolicy(answers.publicContentFreshness),
        fingerprintedAssets: "public, max-age=31536000, immutable",
      },
      upgradeTriggers: [
        "Cold-start evidence causes dynamic p95 response time to exceed 800 ms after code and query optimization.",
        "Peak concurrency or a scheduled burst exceeds the verified maxInstances setting.",
        "Memory, bandwidth, database, authentication, build, or storage usage approaches a provider quota.",
        "Monthly spend reaches the $25 manual-review threshold.",
      ],
    };
  }

  return {
    version: 1,
    generatedOn: new Date().toISOString().slice(0, 10),
    inputs: answers,
    recommendation,
    services: {
      authentication: answers.needsAuthentication,
      database: answers.needsDatabase,
      uploads: answers.needsUploads,
      backgroundJobs: answers.needsBackgroundJobs,
      email: answers.needsEmail,
      ai: answers.needsAI,
      realtime: answers.needsRealtime,
      customDomain: answers.needsCustomDomain,
    },
    performance: commonPerformance(),
    costPolicy: commonCostPolicy(),
  };
}

function markdownValue(value) {
  if (Array.isArray(value)) return value.join(", ");
  if (value && typeof value === "object") return JSON.stringify(value);
  return String(value);
}

export function renderHostingDecision(record) {
  const { inputs, recommendation, performance, costPolicy } = record;
  const runtimeRows = Object.entries(recommendation.runtime)
    .map(([key, value]) => `| ${key} | ${markdownValue(value)} |`)
    .join("\n");
  const serviceRows = Object.entries(record.services)
    .map(([key, value]) => `| ${key} | ${value ? "Required" : "Not currently required"} |`)
    .join("\n");
  return `# Hosting Decision

## Status

- **Decision:** Recommended; deployment still requires the project's normal release authority.
- **Provider:** ${recommendation.provider}
- **Plan:** ${recommendation.plan}
- **Architecture:** ${recommendation.architecture}
- **Reason:** ${recommendation.reason}
- **Deployment method:** ${recommendation.deploymentMethod}
- **Expected monthly cost band:** ${recommendation.expectedCostBand}
- **Reviewed on:** ${record.generatedOn}

## Questionnaire summary

- **Application type:** ${inputs.appType}
- **Access:** ${inputs.access}
- **Daily visits / peak simultaneous users:** ${inputs.dailyVisits} / ${inputs.peakConcurrentUsers}
- **Scheduled burst:** ${inputs.scheduledBurst ? "Yes" : "No"}
- **Primary audience region:** ${inputs.primaryUserRegion}
- **Secondary audience regions:** ${inputs.secondaryUserRegions.length ? inputs.secondaryUserRegions.join(", ") : "None"}
- **Data sensitivity:** ${inputs.dataSensitivity}
- **Availability requirement:** ${inputs.availabilityRequirement}
- **Cold-start preference:** ${inputs.coldStartTolerance}
- **Public-content freshness:** ${inputs.publicContentFreshness}
- **Monthly budget:** $${inputs.monthlyBudgetUsd}
- **Existing stack:** ${inputs.existingStack.length ? inputs.existingStack.join(", ") : "None"}

## Services

| Service | Decision |
| --- | --- |
${serviceRows}

## Runtime settings

| Setting | Decision |
| --- | --- |
${runtimeRows}

## Cache policy

- **Fingerprinted assets:** ${recommendation.caching.fingerprintedAssets}
- **Public changing content:** ${recommendation.caching.publicContent}
- **Private or personalized content:** ${recommendation.caching.privateContent}

## Performance acceptance targets

- LCP ≤ ${performance.lcpP75Ms} ms at p75.
- INP ≤ ${performance.inpP75Ms} ms at p75.
- CLS ≤ ${performance.clsP75} at p75.
- Cached public TTFB ≤ ${performance.cachedTtfbP75Ms} ms at p75.
- Normal authenticated/dynamic TTFB ≤ ${performance.dynamicTtfbP95Ms} ms at p95.
- Primary data visible ≤ ${performance.primaryDataP75Ms} ms at p75.
- Warn and document initial JavaScript above ${Math.round(performance.initialJavaScriptWarningBytes / 1024)} KiB or initial transfer above ${Math.round(performance.initialTransferWarningBytes / 1024 / 1024)} MiB.
- Verify ${performance.representativeConcurrentUsers} simultaneous representative users without 5xx errors or material response-time collapse.

## Cost controls

- **Alerts:** ${costPolicy.alertThresholdsUsd.map((value) => `$${value}`).join(", ")}
- **Manual review:** $${costPolicy.manualReviewAtUsd}
- **Automatic shutdown:** No; budget alerts are notifications, not hard caps.

## Upgrade triggers

${recommendation.upgradeTriggers.map((trigger) => `- ${trigger}`).join("\n")}

## Evidence and approval

- **Questionnaire source:**
- **Official pricing/terms checked on:**
- **Production performance evidence:**
- **Approved exceptions:**
`;
}

async function main() {
  const [inputPath, outputPath] = process.argv.slice(2);
  invariant(inputPath, "Use: hosting-recommender.mjs <answers.json> [HOSTING-DECISION.md]");
  const answers = JSON.parse(await readFile(inputPath, "utf8"));
  const decision = renderHostingDecision(recommendHosting(answers));
  if (outputPath) {
    await writeFile(outputPath, decision);
    process.stdout.write(`${outputPath}\n`);
  } else {
    process.stdout.write(decision);
  }
}

// Compare real paths so the script still runs when launched through a symlinked skill folder.
function invokedDirectly() {
  if (!process.argv[1]) return false;
  try {
    return realpathSync(fileURLToPath(import.meta.url)) === realpathSync(process.argv[1]);
  } catch {
    return false;
  }
}

if (invokedDirectly()) {
  main().catch((error) => {
    process.stderr.write(`${error.message}\n`);
    process.exitCode = 1;
  });
}
