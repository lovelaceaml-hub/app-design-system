import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { createServer } from "node:http";
import { mkdir, mkdtemp, readFile, rm, unlink, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";
import {
  approveDesign,
  reviewDesign,
  verifyDesign,
} from "../skill/build-polished-apps/assets/design-fidelity/scripts/design-fidelity.mjs";

function fixtureHtml(variant) {
  const changes = {
    faithful: "",
    typography: `
      body { font-family: Georgia, serif !important; }
      h1 { font-family: Impact, sans-serif !important; font-size: 2.2rem !important; letter-spacing: .08em !important; }
      .item { font-size: 1.35rem !important; }
    `,
    spacing: `
      .shell { padding: 5rem !important; }
      .content { gap: 4rem !important; }
      .item { padding: 2.5rem !important; }
    `,
    color: `
      body { color: #fff !important; background: #1626c8 !important; }
      .shell { background: #ff6754 !important; border-color: #111 !important; }
      .item { background: #d9ff42 !important; border-color: #111 !important; }
    `,
    layout: `
      .content { grid-template-columns: 1fr !important; }
      .hero { order: 2; }
      .list { order: 1; grid-template-columns: repeat(3, 1fr) !important; }
    `,
    imagery: `
      .signature-art { background: #132dd8 !important; border-radius: 0 !important; transform: rotate(18deg) scale(.65); }
      .signature-art::before { background: #ff6f4d !important; transform: translate(45%, -35%) scale(1.8); }
    `,
  };
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <style>
    * { box-sizing: border-box; }
    body { min-height: 100vh; margin: 0; color: #2c3440; background: #eee9df; font-family: Arial, sans-serif; }
    .shell { min-height: 100vh; padding: clamp(1.5rem, 5vw, 4rem); background: #fbfaf7; border-top: 12px solid #ad634c; }
    header { display: flex; align-items: center; justify-content: space-between; padding-bottom: 1.25rem; border-bottom: 1px solid #c9c6bf; }
    header span { color: #8a4d3b; font-size: .72rem; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; }
    .content { display: grid; grid-template-columns: minmax(0, 1.4fr) minmax(15rem, .6fr); gap: clamp(1.5rem, 5vw, 5rem); align-items: end; min-height: calc(100vh - 8rem); padding-top: 2rem; }
    h1 { max-width: 8ch; margin: 0; font-size: clamp(3rem, 8vw, 7rem); line-height: .9; letter-spacing: -.06em; }
    .hero p { max-width: 36ch; color: #626a75; font-size: 1.05rem; line-height: 1.6; }
    .signature-art { position: relative; width: min(16rem, 58vw); aspect-ratio: 2 / 1; margin-top: 1.25rem; overflow: hidden; background: #d7c7a9; border-radius: 50% 8px 50% 8px; }
    .signature-art::before { position: absolute; inset: 22% 9% 18% 42%; content: ""; background: #ad634c; border-radius: 50%; }
    .list { display: grid; gap: .75rem; }
    .item { padding: 1rem; background: #f2eee7; border: 1px solid #d9d3c9; border-radius: 14px; font-size: .9rem; }
    .item strong { display: block; margin-bottom: .25rem; }
    @media (max-width: 600px) {
      .shell { padding: 1.25rem; }
      .content { grid-template-columns: 1fr; align-content: end; min-height: calc(100vh - 5rem); }
      h1 { font-size: clamp(3rem, 17vw, 5rem); }
    }
    ${changes[variant] ?? changes.faithful}
  </style>
</head>
<body>
  <main class="shell" data-design-ready>
    <header data-signature-design><span>Saturday preparation</span><b>LV service</b></header>
    <section class="content">
      <div class="hero">
        <h1>Two roles need care.</h1>
        <p>Prepare the people and assignments before Friday evening without turning service into anonymous metrics.</p>
        <div class="signature-art" data-signature-design aria-label="Abstract route marker"></div>
      </div>
      <div class="list">
        <div class="item"><strong>Opening prayer</strong>Assigned to Br. Samuel</div>
        <div class="item"><strong>Usher</strong>Needs one person</div>
        <div class="item" data-primary-action><strong>Continue preparation</strong>Review the two open roles</div>
      </div>
    </section>
  </main>
</body>
</html>`;
}

function makeConfig(baseURL, configDir, outputDir = "test-results/design-fidelity") {
  return {
    version: 1,
    baseURL,
    referenceDir: "tests/design-fidelity/approved",
    outputDir,
    maxDiffPixelRatio: 0.01,
    pixelThreshold: 0.2,
    direction: {
      id: "automated-fixture",
      status: "approved",
      approvedBy: "Automated test fixture",
      approvedOn: "test-only",
      approvalRevision: 1,
      approvalNote: "Automated test approval only",
    },
    cases: [
      {
        id: "primary-phone",
        role: "primary",
        source: { type: "route", path: "/?variant=faithful" },
        target: { path: "/?variant=faithful" },
        viewport: { width: 390, height: 844 },
        readySelector: "[data-design-ready]",
        masks: [],
      },
      {
        id: "primary-desktop",
        role: "primary",
        source: { type: "route", path: "/?variant=faithful" },
        target: { path: "/?variant=faithful" },
        viewport: { width: 1440, height: 900 },
        readySelector: "[data-design-ready]",
        masks: [],
      },
      ...[
        ["decisive-action-phone", "decisive-action"],
        ["empty-state-phone", "empty"],
        ["loading-state-phone", "loading"],
        ["error-state-phone", "error"],
        ["success-state-phone", "success"],
      ].map(([id, role]) => ({
        id,
        role,
        source: { type: "route", path: "/?variant=faithful" },
        target: { path: "/?variant=faithful" },
        viewport: { width: 390, height: 844 },
        readySelector: "[data-design-ready]",
        masks: [],
      })),
    ],
    __testConfigPath: path.join(configDir, "design-fidelity.config.mjs"),
  };
}

function withVariant(config, variant) {
  return {
    ...config,
    outputDir: `test-results/${variant}`,
    direction: { ...config.direction },
    cases: config.cases.map((entry) => ({
      ...entry,
      source: { ...entry.source },
      target: { path: `/?variant=${variant}` },
      viewport: { ...entry.viewport },
      masks: [...entry.masks],
    })),
  };
}

test(
  "the fidelity gate approves, verifies, reports, and fails closed",
  { timeout: 180_000 },
  async () => {
    const temporaryDirectory = await mkdtemp(path.join(os.tmpdir(), "design-fidelity-test-"));
    let activeVariant = null;
    const server = createServer((request, response) => {
      const url = new URL(request.url, "http://127.0.0.1");
      response.writeHead(200, { "content-type": "text/html; charset=utf-8" });
      response.end(
        fixtureHtml(
          activeVariant ?? url.searchParams.get("variant") ?? "faithful",
        ),
      );
    });
    await new Promise((resolvePromise) => server.listen(0, "127.0.0.1", resolvePromise));
    const address = server.address();
    const baseURL = `http://127.0.0.1:${address.port}`;
    const config = makeConfig(baseURL, temporaryDirectory);
    const configPath = config.__testConfigPath;

    try {
      const manifest = await approveDesign(config, {
        configPath,
        allowTestFixture: true,
      });
      assert.equal(manifest.cases.length, 7);
      execFileSync("git", ["init", "-q"], { cwd: temporaryDirectory });
      execFileSync("git", ["config", "user.name", "Design Fidelity Test"], {
        cwd: temporaryDirectory,
      });
      execFileSync("git", ["config", "user.email", "test@example.invalid"], {
        cwd: temporaryDirectory,
      });
      execFileSync(
        "git",
        ["add", "tests/design-fidelity/approved"],
        { cwd: temporaryDirectory },
      );
      execFileSync("git", ["commit", "-qm", "Approve fixture references"], {
        cwd: temporaryDirectory,
      });
      await assert.rejects(
        approveDesign(config, {
          configPath,
          allowTestFixture: true,
        }),
        /Approved references already exist/,
      );
      await assert.rejects(
        approveDesign(config, {
          configPath,
          allowTestFixture: true,
          replaceApprovedReference: true,
        }),
        /higher approvalRevision/,
      );
      await assert.rejects(
        approveDesign(
          {
            ...config,
            direction: {
              ...config.direction,
              approvalRevision: 2,
            },
          },
          {
            configPath,
            allowTestFixture: true,
            replaceApprovedReference: true,
          },
        ),
        /new approvalNote/,
      );

      const faithful = await verifyDesign(config, {
        configPath,
        targetBaseURL: baseURL,
      });
      assert.equal(faithful.pass, true);
      assert.ok(faithful.cases.every((entry) => entry.mismatchRatio === 0));
      const alternateBaseURL = `${baseURL}/live-base`;
      const liveStyleResult = await verifyDesign(config, {
        configPath,
        targetBaseURL: alternateBaseURL,
      });
      assert.equal(liveStyleResult.pass, true);
      assert.match(liveStyleResult.reportPath, /live-127-0-0-1-/);
      assert.equal(
        (
          await reviewDesign(config, {
            configPath,
            targetBaseURL: alternateBaseURL,
          })
        ).record.pass,
        true,
      );

      const pendingConfig = {
        ...withVariant(config, "faithful"),
        referenceDir: "tests/design-fidelity/pending",
        direction: {
          id: "pending-fixture",
          status: "pending",
          approvedBy: "",
          approvedOn: "",
          approvalRevision: 0,
          approvalNote: "",
        },
      };
      await assert.rejects(
        approveDesign(pendingConfig, {
          configPath,
          allowTestFixture: true,
        }),
        /direction is still pending/,
      );

      await assert.rejects(
        verifyDesign(
          {
            ...config,
            maxDiffPixelRatio: 0.02,
          },
          { configPath },
        ),
        /no more than the one-percent standard/,
      );
      await assert.rejects(
        verifyDesign(
          {
            ...config,
            pixelThreshold: 0.8,
          },
          { configPath },
        ),
        /0.2 color-difference standard/,
      );
      await assert.rejects(
        verifyDesign(
          {
            ...config,
            cases: config.cases.map((entry, index) => ({
              ...entry,
              target:
                index === 0
                  ? { path: "//example.invalid/not-the-app" }
                  : { ...entry.target },
            })),
          },
          { configPath },
        ),
        /same-project route/,
      );
      await assert.rejects(
        verifyDesign(
          {
            ...config,
            cases: config.cases.map((entry, index) => ({
              ...entry,
              viewport:
                index === 0
                  ? { width: 400, height: 844 }
                  : { ...entry.viewport },
            })),
          },
          { configPath },
        ),
        /primary journey requires a canonical 390 × 844 phone case/,
      );
      await assert.rejects(
        verifyDesign(
          {
            ...config,
            cases: config.cases.filter((entry) => entry.role !== "success"),
          },
          { configPath },
        ),
        /A success fidelity case is required before approval/,
      );

      const exportDirectory = path.join(temporaryDirectory, "design-exports");
      await mkdir(exportDirectory, { recursive: true });
      const fileConfig = {
        ...withVariant(config, "faithful"),
        referenceDir: "tests/design-fidelity/file-approved",
        outputDir: "test-results/file-source",
        cases: config.cases.map((entry) => ({
          ...entry,
          source: {
            type: "file",
            path: `design-exports/${entry.id}.png`,
          },
          target: { ...entry.target },
          viewport: { ...entry.viewport },
          masks: [],
        })),
      };
      for (const entry of manifest.cases) {
        await writeFile(
          path.join(exportDirectory, `${entry.id}.png`),
          await readFile(
            path.join(
              temporaryDirectory,
              "tests/design-fidelity/approved",
              entry.referenceFile,
            ),
          ),
        );
      }
      await approveDesign(fileConfig, {
        configPath,
        allowTestFixture: true,
      });
      execFileSync(
        "git",
        ["add", "tests/design-fidelity/file-approved"],
        { cwd: temporaryDirectory },
      );
      execFileSync("git", ["commit", "-qm", "Approve exported fixture references"], {
        cwd: temporaryDirectory,
      });
      assert.equal((await verifyDesign(fileConfig, { configPath })).pass, true);

      for (const variant of ["typography", "spacing", "color", "layout", "imagery"]) {
        activeVariant = variant;
        const result = await verifyDesign(config, { configPath });
        assert.equal(result.pass, false, `${variant} regression should fail`);
        assert.ok(
          result.cases.some((entry) => entry.mismatchRatio > 0.01),
          `${variant} regression should exceed the one-percent limit`,
        );
      }
      activeVariant = null;

      await verifyDesign(config, { configPath });
      const review = await reviewDesign(config, { configPath });
      assert.match(await readFile(review.reportPath, "utf8"), /Every case passed/);

      const approvedManifestPath = path.join(
        temporaryDirectory,
        "tests/design-fidelity/approved/manifest.json",
      );
      const originalManifest = await readFile(approvedManifestPath);
      const editedManifest = JSON.parse(originalManifest.toString("utf8"));
      editedManifest.approvedAt = "2099-01-01T00:00:00.000Z";
      await writeFile(
        approvedManifestPath,
        `${JSON.stringify(editedManifest, null, 2)}\n`,
      );
      await assert.rejects(
        verifyDesign(config, { configPath }),
        /uncommitted changes/,
      );
      await writeFile(approvedManifestPath, originalManifest);

      const referencePath = path.join(
        temporaryDirectory,
        "tests/design-fidelity/approved/primary-phone.png",
      );
      const originalReference = await readFile(referencePath);
      await unlink(referencePath);
      await assert.rejects(
        verifyDesign(config, { configPath }),
        /approved reference is missing/,
      );
      await writeFile(referencePath, originalReference);
      await assert.rejects(
        reviewDesign(config, { configPath }),
        /No fidelity results exist/,
      );

      const alteredReference = Buffer.from(originalReference);
      alteredReference[alteredReference.length - 12] ^= 1;
      await writeFile(referencePath, alteredReference);
      await assert.rejects(
        verifyDesign(config, { configPath }),
        /approved reference hash changed/,
      );
      await writeFile(referencePath, originalReference);

      const maskedConfig = withVariant(config, "faithful");
      maskedConfig.referenceDir = "tests/design-fidelity/masked";
      maskedConfig.cases[0].masks = [
        {
          selector: "h1",
          reason: "Attempt to hide the main heading",
        },
      ];
      await assert.rejects(
        approveDesign(maskedConfig, {
          configPath,
          allowTestFixture: true,
        }),
        /masks cannot cover navigation, headings, primary actions, or signature design elements/,
      );

      const wrapperMaskedConfig = withVariant(config, "faithful");
      wrapperMaskedConfig.referenceDir = "tests/design-fidelity/wrapper-masked";
      wrapperMaskedConfig.cases[0].masks = [
        {
          selector: ".hero",
          reason: "Attempt to hide a wrapper around the main heading",
        },
      ];
      await assert.rejects(
        approveDesign(wrapperMaskedConfig, {
          configPath,
          allowTestFixture: true,
        }),
        /masks cannot cover navigation, headings, primary actions, or signature design elements/,
      );
    } finally {
      await new Promise((resolvePromise) => server.close(resolvePromise));
      await rm(temporaryDirectory, { recursive: true, force: true });
    }
  },
);
