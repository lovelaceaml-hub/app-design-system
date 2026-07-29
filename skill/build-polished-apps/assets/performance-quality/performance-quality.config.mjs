export default {
  version: 1,
  baseURL: "http://127.0.0.1:3000",
  outputDir: "test-results/performance-quality",
  samples: 4,
  budgets: {
    lcpP75Ms: 2500,
    inpP75Ms: 200,
    clsP75: 0.1,
    cachedTtfbP75Ms: 300,
    dynamicTtfbP95Ms: 800,
    primaryDataP75Ms: 1500,
    initialJavaScriptWarningBytes: 307200,
    initialTransferWarningBytes: 2097152,
    loadP95Ms: 1200,
    maxLoadSlowdownRatio: 2
  },
  routes: [
    {
      id: "primary-phone",
      kind: "dynamic",
      path: "/?performance-fixture=primary",
      viewport: { width: 390, height: 844 },
      networkProfile: "mobile-fast-4g",
      testRepeatVisit: true,
      readySelector: "[data-design-ready]",
      primaryDataSelector: "[data-primary-data-ready]",
      primaryActionSelector: "[data-primary-action]"
    }
  ],
  loadTest: {
    path: "/?performance-fixture=load",
    concurrentUsers: 50,
    timeoutMs: 15000
  },
  coldStart: {
    strategy: "provider-monitoring",
    evidence: "Example only: replace with the dated provider cold-start chart and measured p95.",
    measuredOn: "2026-07-29",
    observedP95Ms: 1200,
    evidenceFile: "docs/evidence/cold-start.json",
    maxMs: 1500
  },
  approvedExceptions: [],
  webServer: {
    buildCommand: "npm run build",
    command: "npm run start -- --hostname 127.0.0.1 --port 3000",
    url: "http://127.0.0.1:3000",
    timeoutMs: 120000
  }
};
