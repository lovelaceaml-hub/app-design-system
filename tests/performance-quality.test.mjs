import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";

import {
  evaluatePerformance,
  normalizePerformanceConfig,
} from "../skill/build-polished-apps/assets/performance-quality/scripts/performance-quality.mjs";

function config(overrides = {}) {
  return normalizePerformanceConfig({
    version: 1,
    baseURL: "http://127.0.0.1:3000",
    samples: 4,
    routes: [
      {
        id: "primary-phone",
        kind: "dynamic",
        path: "/fixture",
        readySelector: "main",
        primaryDataSelector: "main",
        primaryActionSelector: "button",
        viewport: { width: 390, height: 844 },
      },
    ],
    loadTest: {
      path: "/fixture",
      concurrentUsers: 50,
    },
    coldStart: {
      strategy: "provider-monitoring",
      evidence: "The provider response chart is reviewed after every production deployment.",
      measuredOn: "2026-07-29",
      observedP95Ms: 900,
      evidenceFile: "docs/evidence/cold-start.json",
    },
    approvedExceptions: [],
    ...overrides,
  }, "/tmp/performance-quality.config.mjs");
}

function sample(overrides = {}) {
  return {
    lcpMs: 1200,
    inpMs: 80,
    cls: 0.02,
    ttfbMs: 240,
    primaryDataMs: 700,
    initialJavaScriptBytes: 180 * 1024,
    initialTransferBytes: 900 * 1024,
    ...overrides,
  };
}

function measurements(sampleOverrides = {}, loadOverrides = {}) {
  return {
    routes: [
      {
        id: "primary-phone",
        samples: Array.from({ length: 4 }, () => sample(sampleOverrides)),
        repeatSamples: Array.from({ length: 4 }, () => sample(sampleOverrides)),
      },
    ],
    load: {
      concurrentUsers: 50,
      errorCount: 0,
      p95Ms: 500,
      baselineP95Ms: 300,
      ...loadOverrides,
    },
  };
}

test("a faithful fast implementation passes every default budget", () => {
  const result = evaluatePerformance(measurements(), config());
  assert.equal(result.pass, true);
  assert.equal(result.checks.every((check) => check.pass), true);
});

test("core speed, stability, and load regressions fail visibly", () => {
  const result = evaluatePerformance(
    measurements(
      { lcpMs: 3200, inpMs: 420, cls: 0.2, ttfbMs: 1200 },
      { errorCount: 2, p95Ms: 2100 },
    ),
    config(),
  );
  assert.equal(result.pass, false);
  const failed = new Set(result.checks.filter((check) => !check.pass).map((check) => check.metric));
  for (const metric of [
    "lcpP75Ms",
    "inpP75Ms",
    "clsP75",
    "dynamicTtfbP95Ms",
    "errorCount",
    "loadP95Ms",
  ]) {
    assert.ok(failed.has(metric), `${metric} should fail`);
  }
});

test("oversized JavaScript fails without Anthony's specific exception", () => {
  const failed = evaluatePerformance(
    measurements({ initialJavaScriptBytes: 500 * 1024 }),
    config(),
  );
  assert.equal(failed.pass, false);
  assert.equal(
    failed.checks.find((check) => check.metric === "initialJavaScriptBytes").pass,
    false,
  );

  const approved = evaluatePerformance(
    measurements({ initialJavaScriptBytes: 500 * 1024 }),
    config({
      approvedExceptions: [
        {
          routeId: "primary-phone",
          metric: "initialJavaScriptBytes",
          reason: "The approved editor requires this client bundle for offline operation.",
          approvedBy: "Anthony",
        },
      ],
    }),
  );
  assert.equal(approved.pass, true);
});

test("missing routes, missing load evidence, and weak exception records fail closed", () => {
  assert.throws(
    () => evaluatePerformance({ routes: [], load: {} }, config()),
    /measurements are missing/,
  );
  const missingRepeat = measurements();
  delete missingRepeat.routes[0].repeatSamples;
  assert.throws(
    () => evaluatePerformance(missingRepeat, config()),
    /repeat-visit samples are required/,
  );
  assert.throws(
    () =>
      config({
        approvedExceptions: [
          {
            routeId: "primary-phone",
            metric: "lcpP75Ms",
            reason: "Allow slow page for now because it is complicated.",
            approvedBy: "Anthony",
          },
        ],
      }),
    /Only initial JavaScript and transfer-size warnings/,
  );
});

test("local measurement requires a production build and production server", () => {
  const base = {
    version: 1,
    baseURL: "http://127.0.0.1:3000",
    samples: 4,
    routes: [{
      id: "primary-phone",
      kind: "dynamic",
      path: "/fixture",
      readySelector: "main",
      primaryDataSelector: "main",
      primaryActionSelector: "button",
      viewport: { width: 390, height: 844 },
    }],
    loadTest: { path: "/fixture", concurrentUsers: 50 },
    coldStart: {
      strategy: "provider-monitoring",
      evidence: "The provider response chart is reviewed after every production deployment.",
      measuredOn: "2026-07-29",
      observedP95Ms: 900,
      evidenceFile: "docs/evidence/cold-start.json",
    },
    approvedExceptions: [],
  };
  assert.throws(
    () => normalizePerformanceConfig({
      ...base,
      webServer: {
        command: "npm run start",
        url: "http://127.0.0.1:3000",
      },
    }),
    /buildCommand is required/,
  );
  assert.throws(
    () => normalizePerformanceConfig({
      ...base,
      webServer: {
        buildCommand: "npm run build",
        command: "npm run dev",
        url: "http://127.0.0.1:3000",
      },
    }),
    /production build rather than a development server/,
  );
  assert.throws(
    () => normalizePerformanceConfig({
      ...base,
      coldStart: {
        strategy: "provider-monitoring",
        evidence: "A vague sentence without dated measurement fields must not pass.",
      },
    }),
    /measuredOn/,
  );
});

test("primary-data timing waits for the loaded-data marker to become visible", async () => {
  const source = await readFile(
    new URL(
      "../skill/build-polished-apps/assets/performance-quality/scripts/performance-quality.mjs",
      import.meta.url,
    ),
    "utf8",
  );
  assert.match(
    source,
    /locator\(route\.primaryDataSelector\)\.first\(\)\.waitFor\(\{ state: "visible" \}\)/,
  );
});

test("a route with no viewport defaults to the phone size and the phone network profile", () => {
  const normalized = config({
    routes: [
      {
        id: "default-viewport",
        kind: "dynamic",
        path: "/fixture",
        readySelector: "main",
        primaryActionSelector: "button",
      },
    ],
  });
  const [route] = normalized.routes;
  assert.deepEqual(route.viewport, { width: 390, height: 844 });
  assert.equal(route.networkProfile, "mobile-fast-4g");
});
