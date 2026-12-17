export default {
  version: 2,
  baseURL: "http://127.0.0.1:3000",
  candidateManifest: "docs/DESIGN-CANDIDATES.json",
  // Set false for layout alternatives within an approved identity, or for approvedDirection reuse.
  newIdentity: true,
  // For approved-direction reuse, replace directions with approvedDirection as shown in README.md.
  directions: [
    {
      id: "direction-a",
      artifacts: {
        phone: "docs/design/directions/direction-a-phone.png",
        desktop: "docs/design/directions/direction-a-desktop.png",
      },
    },
    {
      id: "direction-b",
      artifacts: {
        phone: "docs/design/directions/direction-b-phone.png",
        desktop: "docs/design/directions/direction-b-desktop.png",
      },
    },
    {
      id: "direction-c",
      artifacts: {
        phone: "docs/design/directions/direction-c-phone.png",
        desktop: "docs/design/directions/direction-c-desktop.png",
      },
    },
  ],
  selection: {
    directionId: "direction-a",
    selectedBy: "Anthony",
    selectedOn: "YYYY-MM-DD",
    note: "Record Anthony's exact choice before building the full prototype.",
  },
  prototype: {
    artifactPath: "docs/design/prototype/index.html",
    interactions: {
      phone: { route: "/prototype", actionSelector: "[data-prototype-primary-action]", outcomeSelector: "[data-prototype-screen='next']" },
      desktop: { route: "/prototype", actionSelector: "[data-prototype-primary-action]", outcomeSelector: "[data-prototype-screen='next']" },
    },
  },
  primaryJourney: [
    { route: "/prototype?screen=one", actionSelector: "[data-prototype-primary-action]", outcomeSelector: "[data-prototype-screen='two']" },
    { route: "/prototype?screen=two", actionSelector: "[data-prototype-primary-action]", outcomeSelector: "[data-prototype-screen='three']" },
    { route: "/prototype?screen=three", actionSelector: "[data-prototype-primary-action]", outcomeSelector: "[data-prototype-screen='four']" },
    { route: "/prototype?screen=four", actionSelector: "[data-prototype-primary-action]", outcomeSelector: "[data-prototype-screen='success']" },
  ],
  states: {
    empty: { route: "/prototype?screen=empty", selector: "[data-prototype-screen='empty']" },
    loading: { route: "/prototype?screen=loading", selector: "[data-prototype-screen='loading']" },
    error: { route: "/prototype?screen=error", selector: "[data-prototype-screen='error']" },
    success: { route: "/prototype?screen=success", selector: "[data-prototype-screen='success']" },
  },
  signatureMotion: {
    relevant: false,
    reason: "No signature motion is part of this approved product direction.",
  },
  webServer: {
    command: "npm run dev -- --hostname 127.0.0.1 --port 3000",
    url: "http://127.0.0.1:3000",
    timeoutMs: 120000,
  },
};
