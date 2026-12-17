import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { chromium } from "@playwright/test";

import {
  normalizeDesignContract,
  proveCommittedArtifact,
  proveInteraction,
  proveSignatureMotion,
  proveStateEvidence,
  validateCandidateManifest,
} from "../skill/build-polished-apps/assets/design-contract/scripts/design-contract.mjs";

const execFileAsync = promisify(execFile);

function candidate(index, adoption = false) {
  return {
    name: `Candidate ${index}`,
    url: `https://example.com/items/${index}`,
    purpose: "Supports the product-specific hierarchy.",
    ...(adoption ? {
      cost: "Free",
      licenseUrl: `https://example.com/licenses/${index}`,
      performanceImpact: "Small reviewed source file.",
      phoneBehavior: "Recomposes into the phone hierarchy.",
      desktopBehavior: "Supports the wider desktop composition.",
    } : {}),
  };
}

function manifest(count = 5) {
  return {
    version: 1,
    categories: [
      {
        id: "layout-templates",
        relevant: true,
        referenceCandidates: Array.from({ length: count }, (_, index) => candidate(index + 1)),
        adoptionCandidates: Array.from({ length: count }, (_, index) => candidate(index + 11, true)),
        auditionedCandidateUrls: ["https://example.com/items/11"],
      },
      ...["components", "icons", "typography", "photography", "illustration", "motion"].map((id) => ({
        id,
        relevant: false,
        reason: "This category has no useful product job in the approved direction.",
      })),
    ],
  };
}

function interaction(route) {
  return {
    route,
    actionSelector: "[data-prototype-primary-action]",
    outcomeSelector: "[data-prototype-screen='next']",
  };
}

test("candidate rounds require five exact links and complete adoption evidence", () => {
  assert.doesNotThrow(() => validateCandidateManifest(manifest()));
  assert.throws(() => validateCandidateManifest(manifest(4)), /at least five candidates/);
  const homepage = manifest();
  homepage.categories[0].referenceCandidates[0].url = "https://example.com/";
  assert.throws(() => validateCandidateManifest(homepage), /direct item or guidance page/);
  const missingLicense = manifest();
  delete missingLicense.categories[0].adoptionCandidates[0].licenseUrl;
  assert.throws(() => validateCandidateManifest(missingLicense), /licenseUrl/);
});

test("direction and prototype artifacts must already be committed and unchanged", async () => {
  const repository = await mkdtemp(path.join(tmpdir(), "design-contract-artifact-"));
  const artifact = path.join(repository, "prototype.html");
  try {
    await execFileAsync("git", ["init", repository]);
    await writeFile(artifact, "approved prototype\n", "utf8");
    await execFileAsync("git", ["-C", repository, "add", "prototype.html"]);
    await execFileAsync("git", [
      "-C", repository,
      "-c", "user.name=Design Contract Test",
      "-c", "user.email=design-contract@example.invalid",
      "commit", "-m", "Add approved prototype",
    ]);
    await assert.doesNotReject(() => proveCommittedArtifact(artifact, repository));
    await writeFile(artifact, "silently changed prototype\n", "utf8");
    await assert.rejects(
      () => proveCommittedArtifact(artifact, repository),
      /committed and unchanged/,
    );
  } finally {
    await rm(repository, { recursive: true, force: true });
  }
});

function contractFixture() {
  const directions = ["alpha", "bravo"].map((id) => ({
    id,
    artifacts: {
      phone: `docs/design/directions/${id}-phone.png`,
      desktop: `docs/design/directions/${id}-desktop.png`,
    },
  }));
  return {
    version: 2,
    baseURL: "http://127.0.0.1:3000",
    candidateManifest: "docs/DESIGN-CANDIDATES.json",
    directions,
    selection: {
      directionId: "alpha",
      selectedBy: "Anthony",
      selectedOn: "2026-08-10",
      note: "Anthony chose the start-first direction after comparing both options.",
    },
    prototype: {
      artifactPath: "docs/design/prototype/index.html",
      interactions: {
        phone: interaction("/prototype"),
        desktop: interaction("/prototype"),
      },
    },
    primaryJourney: [1, 2, 3, 4].map((id) => interaction(`/journey/${id}`)),
    states: {
      empty: { route: "/states/empty", selector: "[data-prototype-screen='empty']" },
      loading: { route: "/states/loading", selector: "[data-prototype-screen='loading']" },
      error: { route: "/states/error", selector: "[data-prototype-screen='error']" },
      success: { route: "/states/success", selector: "[data-prototype-screen='success']" },
    },
    signatureMotion: {
      relevant: false,
      reason: "No signature motion is part of this approved fixture.",
    },
  };
}

test("new-direction evidence requires two or three direction artifacts, Anthony's choice, one clickable journey, and states", () => {
  const config = contractFixture();
  const { directions } = config;
  assert.doesNotThrow(() => normalizeDesignContract(config, "/tmp/design-contract.config.mjs"));
  assert.doesNotThrow(() => normalizeDesignContract({
    ...config,
    directions: [
      ...directions,
      {
        id: "charlie",
        artifacts: {
          phone: "docs/design/directions/charlie-phone.png",
          desktop: "docs/design/directions/charlie-desktop.png",
        },
      },
    ],
  }, "/tmp/design-contract.config.mjs"));
  assert.throws(
    () => normalizeDesignContract({ ...config, directions: directions.slice(0, 1) }),
    /Two or three directions/,
  );
  assert.throws(
    () => normalizeDesignContract({ ...config, directions: [...directions, ...directions] }),
    /Two or three directions/,
  );
  assert.throws(
    () => normalizeDesignContract({ ...config, newIdentity: true }),
    /requires exactly three directions/,
  );
  assert.doesNotThrow(() => normalizeDesignContract({
    ...config,
    newIdentity: true,
    directions: [...directions, { ...directions[1], id: "charlie" }],
  }));
  assert.throws(
    () => normalizeDesignContract({
      ...config,
      selection: { ...config.selection, selectedBy: "agent" },
    }),
    /must be Anthony/,
  );
  assert.throws(
    () => normalizeDesignContract({ ...config, primaryJourney: config.primaryJourney.slice(0, 3) }),
    /at least four clickable/,
  );
  assert.throws(
    () => normalizeDesignContract({
      ...config,
      states: {
        ...config.states,
        success: { route: "/states/success", selector: "[data-prototype-screen='error']" },
      },
    }),
    /must be unique/,
  );
});

test("approved-direction reuse requires a committed record, scope and complete prototype", { timeout: 60_000 }, async () => {
  const repository = await mkdtemp(path.join(tmpdir(), "approved-direction-"));
  const configPath = path.join(repository, "design-contract.config.mjs");
  const validator = fileURLToPath(new URL(
    "../skill/build-polished-apps/assets/design-contract/scripts/design-contract.mjs",
    import.meta.url,
  ));
  const server = createServer((request, response) => {
    response.setHeader("content-type", "text/html");
    if (request.url.startsWith("/states/")) {
      response.end(`<p data-prototype-screen="${request.url.split("/").pop()}">Sample state</p>`);
      return;
    }
    response.end(`
      <button data-prototype-primary-action onclick="document.querySelector('p').hidden = false">Continue</button>
      <p data-prototype-screen="next" hidden>Next step</p>
    `);
  });
  try {
    await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
    const git = (...args) => execFileAsync("git", args, { cwd: repository });
    await git("init");
    const config = contractFixture();
    const approval = {
      version: 1,
      decision: "approved",
      ...config.selection,
      revision: "review-v2",
      scope: "Approved primary journey and responsive composition.",
    };
    await writeFile(path.join(repository, "approval.json"), JSON.stringify(approval));
    await writeFile(path.join(repository, "prototype.html"), "Clickable fixture entry point.\n");
    await git("add", "approval.json", "prototype.html");
    await git(
      "-c", "user.name=Design Contract Test",
      "-c", "user.email=design-contract@example.invalid",
      "commit", "-m", "Commit approved direction and prototype",
    );
    const { stdout } = await git("rev-parse", "HEAD");
    delete config.directions;
    delete config.candidateManifest;
    config.baseURL = `http://127.0.0.1:${server.address().port}`;
    config.prototype.artifactPath = "prototype.html";
    config.approvedDirection = {
      recordPath: "approval.json",
      recordCommit: stdout.trim(),
      revision: approval.revision,
      scope: approval.scope,
    };
    const verify = async (input) => {
      await writeFile(configPath, `export default ${JSON.stringify(input)};\n`);
      return execFileAsync(process.execPath, [validator, configPath], { cwd: repository });
    };

    assert.throws(() => normalizeDesignContract({ ...config, directions: [] }), /one per contract/);
    assert.throws(() => normalizeDesignContract({ ...config, newIdentity: true }), /requires a direction comparison/);
    assert.throws(() => normalizeDesignContract({ ...config, prototype: undefined }), /clickable prototype/);
    assert.throws(() => normalizeDesignContract({
      ...config,
      approvedDirection: { ...config.approvedDirection, scope: "" },
    }), /approvedDirection.scope is required/);
    assert.throws(() => normalizeDesignContract({
      ...config,
      approvedDirection: { ...config.approvedDirection, recordCommit: "HEAD" },
    }), /full Git commit hash/);

    await writeFile(path.join(repository, "draft.md"), "Uncommitted draft approval.\n");
    await assert.rejects(() => verify({
      ...config,
      approvedDirection: { ...config.approvedDirection, recordPath: "draft.md" },
    }), /Approved direction record must be a committed file/);
    await assert.rejects(() => verify({
      ...config,
      approvedDirection: { ...config.approvedDirection, recordPath: "../other-project/DESIGN.md" },
    }), /inside this project's Git repository/);

    for (const [field, value] of Object.entries({
      directionId: "bravo",
      selectedOn: "2026-08-11",
      note: "A different approval note that the reviewer did not approve.",
    })) {
      await assert.rejects(() => verify({
        ...config,
        selection: { ...config.selection, [field]: value },
      }), new RegExp(`does not match ${field}`));
    }
    for (const [field, value] of Object.entries({
      revision: "review-v3",
      scope: "Additional screens outside the original approval.",
    })) {
      await assert.rejects(() => verify({
        ...config,
        approvedDirection: { ...config.approvedDirection, [field]: value },
      }), new RegExp(`does not match ${field}`));
    }
    await writeFile(path.join(repository, "approval.json"), JSON.stringify({ ...approval, decision: "pending" }));
    await git("add", "approval.json");
    await git(
      "-c", "user.name=Design Contract Test",
      "-c", "user.email=design-contract@example.invalid",
      "commit", "-m", "Record pending revision",
    );
    const latest = await git("rev-parse", "HEAD");
    await assert.rejects(() => verify({
      ...config,
      approvedDirection: { ...config.approvedDirection, recordCommit: latest.stdout.trim() },
    }), /must contain an explicit version 1 approval/);
    assert.match((await verify(config)).stdout, /PASS: direction evidence and clickable prototype/);
  } finally {
    await new Promise((resolve) => server.close(resolve));
    await rm(repository, { recursive: true, force: true });
  }
});

test("state proof rejects a page that shows multiple important states", { timeout: 30_000 }, async () => {
  const stateNames = ["empty", "loading", "error", "success"];
  const server = createServer((request, response) => {
    const url = new URL(request.url, "http://127.0.0.1");
    const active = url.searchParams.get("state");
    const all = url.searchParams.has("all");
    response.writeHead(200, { "content-type": "text/html; charset=utf-8" });
    response.end(stateNames.map((state) =>
      `<section data-state="${state}" ${all || active === state ? "" : "hidden"}>${state}</section>`,
    ).join(""));
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address();
  const baseURL = `http://127.0.0.1:${port}`;
  const states = Object.fromEntries(stateNames.map((state) => [
    state,
    { route: `/?state=${state}`, selector: `[data-state="${state}"]` },
  ]));
  const browser = await chromium.launch();
  try {
    await assert.doesNotReject(() => proveStateEvidence(browser, baseURL, states));
    await assert.rejects(
      () => proveStateEvidence(browser, baseURL, Object.fromEntries(
        Object.entries(states).map(([state, entry]) => [
          state,
          { ...entry, route: `/?state=${state}&all=1` },
        ]),
      )),
      /also shows the .* state marker/,
    );
  } finally {
    await browser.close();
    await new Promise((resolve) => server.close(resolve));
  }
});

test("interaction proof rejects an outcome that was already visible", { timeout: 30_000 }, async () => {
  const server = createServer((request, response) => {
    const already = new URL(request.url, "http://127.0.0.1").searchParams.has("already");
    response.writeHead(200, { "content-type": "text/html; charset=utf-8" });
    response.end(`<!doctype html>
      <button data-action>Continue</button>
      <p data-outcome ${already ? "" : "hidden"}>Next moment</p>
      <script>
        document.querySelector("[data-action]").addEventListener("click", () => {
          document.querySelector("[data-outcome]").hidden = false;
        });
      </script>`);
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address();
  const baseURL = `http://127.0.0.1:${port}`;
  const browser = await chromium.launch();
  const viewport = { width: 390, height: 844 };
  const baseInteraction = {
    route: "/",
    actionSelector: "[data-action]",
    outcomeSelector: "[data-outcome]",
  };
  try {
    await assert.doesNotReject(() =>
      proveInteraction(browser, baseURL, baseInteraction, viewport, "working"));
    await assert.rejects(
      () => proveInteraction(
        browser,
        baseURL,
        { ...baseInteraction, route: "/?already=1" },
        viewport,
        "already-visible",
      ),
      /already visible before the action/,
    );
  } finally {
    await browser.close();
    await new Promise((resolve) => server.close(resolve));
  }
});

test("signature motion proof fails when the approved state transition is missing", { timeout: 30_000 }, async () => {
  const server = createServer((request, response) => {
    const broken = new URL(request.url, "http://127.0.0.1").searchParams.has("broken");
    response.writeHead(200, { "content-type": "text/html; charset=utf-8" });
    response.end(`<!doctype html>
      <button data-motion-action>Reveal route</button>
      <div data-signature-motion data-motion-state="resting">Journey line</div>
      <p data-motion-outcome hidden>Route revealed</p>
      <script>
        document.querySelector("[data-motion-action]").addEventListener("click", () => {
          ${broken ? "" : `
          document.querySelector("[data-signature-motion]").dataset.motionState = "revealed";
          document.querySelector("[data-motion-outcome]").hidden = false;
          `}
        });
      </script>`);
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address();
  const baseURL = `http://127.0.0.1:${port}`;
  const motion = {
    relevant: true,
    interaction: {
      route: "/",
      actionSelector: "[data-motion-action]",
      outcomeSelector: "[data-motion-outcome]",
    },
    targetSelector: "[data-signature-motion]",
    initialState: "resting",
    finalState: "revealed",
  };
  const browser = await chromium.launch();
  try {
    await assert.doesNotReject(() => proveSignatureMotion(browser, baseURL, motion));
    await assert.rejects(
      () => proveSignatureMotion(browser, baseURL, {
        ...motion,
        interaction: { ...motion.interaction, route: "/?broken=1" },
      }),
      /Timeout|motion state/,
    );
  } finally {
    await browser.close();
    await new Promise((resolve) => server.close(resolve));
  }
});
