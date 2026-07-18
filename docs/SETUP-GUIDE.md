# Setup Guide: Design Tools with Codex, Claude, and Antigravity

This guide uses the least expensive workable setup first. You do not need to buy a design subscription, install a plugin, or use every tool to build a good-looking app.

## Start with the built-in system

1. Open the project in Codex, Claude, or Antigravity.
2. Say: “Use the `build-polished-apps` system for this app.”
3. Give the agent the people, first successful moment, three main jobs, and desired art direction.
4. Ask it to make three visual directions and a clickable main journey.

The system’s starter kit and templates are enough to begin. Use Claude Design, Stitch, or Figma only when one will help you make or communicate the visual direction.

## Option A: Claude Design — the default visual workspace when available

Claude Design is the preferred visual exploration tool in this system when it is already available in your Claude account. Anthropic lists it as a research preview for certain paid Claude plans, so do not purchase a plan just to follow this guide. See [Anthropic’s Claude Design announcement](https://www.anthropic.com/news/claude-design-anthropic-labs).

1. Go to [Claude](https://claude.ai/) and sign in.
2. Start a new chat and look for **Design** or **Claude Design** in the available tools/experience list. Availability can vary while the preview rolls out.
3. Paste the prompt from the User Manual and attach a sketch, logo, screenshot, or brand reference only if it is yours or you have permission to use it.
4. Ask for three clearly different directions, not three color variations of the same layout.
5. Open the strongest direction and ask Claude to show the complete primary journey, including empty, loading, error, success, phone, and desktop states.
6. Save the approved direction or its share link in `DESIGN.md`.
7. Return to Codex or Claude Code and ask it to build the approved direction using the project’s design tokens. Treat generated visuals as a design proposal; test the final app in a browser.

If Claude Design is not shown in your account, skip it. Use the starter kit or try Stitch; the project does not depend on Claude Design.

## Option B: Google Stitch — an alternative for Google or Antigravity projects

Google describes Stitch as an experiment for turning prompts and images into UI designs and front-end code. Its available features can change. See [Google’s Stitch introduction](https://developers.googleblog.com/en/stitch-a-new-way-to-design-uis/).

1. Open [Stitch](https://stitch.withgoogle.com/) and sign in with the Google account you want to use.
2. Create a new design.
3. Describe the app, the first successful moment, the three adjectives, the visual motif, and the device sizes you need.
4. If useful, upload an original sketch or permitted reference image.
5. Generate three directions. Use the controls or chat to refine the one that makes the task clearest.
6. Export or copy the approved design and add its link or screenshots to `DESIGN.md`.
7. Give Antigravity the approved design alongside `PRODUCT-BRIEF.md` and `DESIGN.md`; ask it to implement the interface without adding unrelated visual styles.

Do not treat exported code as finished production code. It still needs the accessibility, responsive, and human usability checks in this system.

## Option C: Figma + official Figma MCP — optional shared source of truth

Use Figma when a project needs detailed collaboration, a lasting component library, or handoff between visual design and code. Figma’s MCP server can give a coding agent structured information from selected frames, components, layouts, and variables. It does not automatically create perfect code; the agent still needs the project’s rules and review. See [Figma’s MCP introduction](https://developers.figma.com/docs/figma-mcp-server/).

### Connect Figma to Codex in the desktop app

1. Open the Codex desktop app.
2. In the upper-left corner, click **Plugins**.
3. Find **Figma** and click the **+** button.
4. Click **Install Figma**.
5. Complete the sign-in and click **Allow access** when Figma asks for permission.
6. Start a Codex task and say which Figma frame or file should guide the work.
7. Ask Codex to use the Figma context together with the app’s `DESIGN.md` and not to invent a second design system.

These are Figma’s recommended Codex app steps; see [Figma’s remote-server installation guide](https://developers.figma.com/docs/figma-mcp-server/remote-server-installation/).

### Connect Figma to Claude Code (optional)

If you use Claude Code in Terminal, open it and run the Figma command shown in Figma’s current installation guide. Figma’s documented manual form is:

```text
claude mcp add --scope user --transport http figma https://mcp.figma.com/mcp
```

Then restart Claude Code, type `/mcp`, select **figma**, and follow the sign-in window to allow access. This is optional—do it only if you are comfortable using Terminal or want an agent to set it up for you. The exact steps can change, so rely on [Figma’s official guide](https://developers.figma.com/docs/figma-mcp-server/remote-server-installation/) if the screen looks different.

## What not to install by default

- Do not add a paid UI library just to make an app look modern.
- Do not add an icon, animation, or stock-image service until the interface has a clear use for it.
- Do not install a Figma connector unless a project has Figma files worth connecting.
- Do not put secret keys, passwords, or private user data into a visual-design prompt.

## Quick troubleshooting

**Claude Design is missing.** It may not be enabled for the current plan or account yet. Use the starter kit or Stitch and continue.

**Figma does not appear in Codex.** Open Plugins again, confirm the installation, and complete the Figma permission window. If it still is not there, restart Codex and check Figma’s official guide for updated availability.

**The generated design looks impressive but confusing.** Return to the first successful moment. Ask for one clear action, familiar labels, a visible success state, and fewer optional choices.

**A design is pretty on desktop but fails on phone.** Treat the phone version as unfinished. Ask the agent to rebuild the hierarchy for narrow screens instead of simply shrinking the desktop layout.
