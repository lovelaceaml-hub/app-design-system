export default {
  version: 1,
  baseURL: "http://127.0.0.1:3000",
  candidateManifest: "docs/DESIGN-CANDIDATES.json",
  selectedDirectionId: "selected-direction",
  directions: [
    {
      id: "direction-a",
      interactions: {
        phone: { route: "/directions/a", actionSelector: "[data-prototype-primary-action]", outcomeSelector: "[data-prototype-screen='next']" },
        desktop: { route: "/directions/a", actionSelector: "[data-prototype-primary-action]", outcomeSelector: "[data-prototype-screen='next']" },
      },
    },
    {
      id: "direction-b",
      interactions: {
        phone: { route: "/directions/b", actionSelector: "[data-prototype-primary-action]", outcomeSelector: "[data-prototype-screen='next']" },
        desktop: { route: "/directions/b", actionSelector: "[data-prototype-primary-action]", outcomeSelector: "[data-prototype-screen='next']" },
      },
    },
    {
      id: "selected-direction",
      interactions: {
        phone: { route: "/directions/selected", actionSelector: "[data-prototype-primary-action]", outcomeSelector: "[data-prototype-screen='next']" },
        desktop: { route: "/directions/selected", actionSelector: "[data-prototype-primary-action]", outcomeSelector: "[data-prototype-screen='next']" },
      },
    },
  ],
  primaryJourney: [
    { route: "/directions/selected?screen=one", actionSelector: "[data-prototype-primary-action]", outcomeSelector: "[data-prototype-screen='two']" },
    { route: "/directions/selected?screen=two", actionSelector: "[data-prototype-primary-action]", outcomeSelector: "[data-prototype-screen='three']" },
    { route: "/directions/selected?screen=three", actionSelector: "[data-prototype-primary-action]", outcomeSelector: "[data-prototype-screen='four']" },
    { route: "/directions/selected?screen=four", actionSelector: "[data-prototype-primary-action]", outcomeSelector: "[data-prototype-screen='success']" },
  ],
  states: {
    empty: { route: "/directions/selected?screen=empty", selector: "[data-prototype-screen='empty']" },
    loading: { route: "/directions/selected?screen=loading", selector: "[data-prototype-screen='loading']" },
    error: { route: "/directions/selected?screen=error", selector: "[data-prototype-screen='error']" },
    success: { route: "/directions/selected?screen=success", selector: "[data-prototype-screen='success']" },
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
