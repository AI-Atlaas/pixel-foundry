# Working on Pixel Foundry

Read [docs/contributing/development.md](docs/contributing/development.md) before changing code. It has the setup, scripts, project layout and release steps.

## Rules

- **Docs ship with the code.** A change that adds a component, or changes its props or behaviour, updates its docs in the same pull request: the page in `docs/components/`, `docs/SUMMARY.md`, the catalog in `docs/components/README.md`, and a line under `## Unreleased` in `docs/contributing/changelog.md`. See "Adding a component" in the development guide.
- **Live demos follow the release.** After a release adds a component, add its demo in `gitbook-integration/frame/demos/` and embed it on its page.
- **Run the checks** before opening a pull request: `npm run typecheck && npm run build && npm test`. `test/docs.test.mjs` fails when a component is missing docs.
- **Redraw the covers** with `npm run covers` after adding a component or palette, and update the component count in `README.md` and `docs/README.md`.
- Use theme tokens in `styles/components.css`, never hard-coded colors, and keep text at 4.5:1 contrast or better.
- Don't edit `dist/`. It's built by `npm run build`.
- **Keep agent rules in this file only.** `CLAUDE.md` and `GEMINI.md` just import it, so change rules here, never there. If a tool doesn't read `AGENTS.md`, add a file for it that points here instead of copying the rules.
