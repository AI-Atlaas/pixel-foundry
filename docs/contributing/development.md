---
description: Work on Pixel Foundry locally, test it and publish a release.
---

# Development

## Setup

```bash
git clone https://github.com/AI-Atlaas/pixel-foundry.git
cd pixel-foundry
npm install
```

Requires Node.js 20 or newer.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run typecheck` | TypeScript check of `src/` |
| `npm run build` | Clears `dist/`, bundles `src/` with tsup (ESM + type definitions), copies `styles/` and fonts, and generates `dist/themes/*.css` |
| `npm test` | Runs `test/*.test.mjs` against the build: WCAG contrast for every palette, token mapping, theme CSS output, syntax colouring, and the docs rules in [Adding a component](#adding-a-component) |
| `npm run covers` | Builds the package, then redraws the README and docs cover images (`docs/.gitbook/assets/hero.png` and `palettes.png`) and the landing's share image (`landing/public/social.png`). See [Cover images](#cover-images) |
| `npm pack` | Builds `ai-atlaas-pixel-foundry-<version>.tgz`, exactly what npm would publish |

`npm test` reads from `dist/`, so run `npm run build` first.

## Project layout

```
├── src/
│   ├── index.ts          public exports
│   ├── core.tsx          button, switch, checkbox, slider, select, modal
│   ├── extras.tsx        the other 31 components
│   ├── copy.ts           enableCopyButtons() for pages without React
│   ├── copy-text.ts      clipboard code shared by copy.ts and PixelCopyButton
│   ├── highlight.ts      highlightCode() for PixelCodeBlock
│   ├── icon.tsx          Icon + icon names
│   ├── click-effects.tsx
│   └── theme.ts          palettes, tokens(), applyTheme(), presetCSS() (no React)
├── styles/
│   ├── components.css    all component styles (becomes dist/styles.css)
│   ├── base.css          optional page styles (becomes dist/base.css)
│   └── fonts/            font files + OFL licenses
├── scripts/
│   ├── build-styles.mjs      writes dist/styles.css, dist/base.css, fonts and themes
│   ├── build-covers.mjs      draws the cover images from covers/
│   ├── covers/               the cover page, made with the package's components
│   ├── prepare-release.mjs   bumps the version and dates the changelog
│   └── release-notes.mjs     prints a version's changelog notes
├── .github/workflows/    Prepare release, Publish to npm, Deploy demos
├── test/                theme.test.mjs, highlight.test.mjs, copy.test.mjs, docs.test.mjs
├── docs/                 this GitBook documentation
├── gitbook-integration/  the live demos and the GitBook block that embeds them
├── landing/             the landing page, a small game run by the components
└── tsup.config.ts
```

## Branches

Name a branch `<type>/<short-description>`, for example `fix/dropdown-icon-size`.

| Type | Use it for |
| --- | --- |
| `feat/` | A new component or feature |
| `fix/` | A bug fix |
| `docs/` | Docs only |
| `landing/` | The landing page |
| `deps/` | Dependency updates |
| `ci/` | Workflows and repository config |
| `chore/` | Cleanup that doesn't change behaviour |

- Use lowercase letters, numbers and hyphens only.
- Keep the description to two to five words that say what changes. Leave out names and dates.
- Open one pull request per branch, and delete the branch after it merges.
- `release-<version>` is reserved for the Prepare release workflow (see [Publishing](#publishing)). Don't create one by hand.
- Never work on `main` directly. Every change reaches it through a pull request.

Branch names are public, so keep private project names and personal details out of them.

## Landing page

`landing/` is a separate Vite app that uses the package from the repo root. It isn't part of the npm package.

```bash
npm install && npm run build
cd landing
npm install
npm run dev
```

| Path | What it holds |
| --- | --- |
| `src/Stage.tsx` | The game's title, controls, hints and score |
| `src/game/` | Level maps (`levels.ts`), physics and drawing (`engine.ts`), the character (`sprites.ts`) and sound |
| `src/Workshop.tsx`, `src/Worlds.tsx` | The sections below the game: toys, palettes and install |
| `src/locales/` | The page's text, one file per language, with the fonts and sizes that language needs |
| `src/locale.tsx` | The list of languages and their addresses |
| `src/release.ts` | The links, and the version and component list, which `vite.config.ts` reads from `package.json` and the docs catalog when the page builds |

`npm run build` in `landing/` writes a static site to `landing/dist/`. Set `SITE_URL` to add the canonical link, the links between languages and the share image. The share image, `landing/public/social.png`, is drawn with the cover images: run `npm run covers` at the repo root.

### Languages on the landing page

The page is built once per language: English at `/`, then `/fr/`, `/ar/`, `/he/`, `/fa/`, `/ja/` and `/zh/` (Simplified Chinese). Change the text in `src/locales/en.tsx` first, then in the other files. `npm run typecheck` fails when a language is missing a message, but it can't tell when a translation is out of date.

The built page at `/` sends visitors to their own language: the one they last chose in the footer's language menu, or else the first of their browser's languages that has a page. The other addresses never redirect. The dev server doesn't redirect either.

To add a language:

1. Copy `src/locales/en.tsx` and translate it. Ask a native speaker to review it.
2. If Geist doesn't cover its script, add fonts and title sizes in a `.css` file beside it, as the [Languages](../getting-started/languages.md) guide describes. Arabic, Hebrew and Persian share `rtl.css`.
3. Add a `src/main.<tag>.tsx` and a `<tag>/index.html`, like the Japanese ones.
4. Add it to `src/locale.tsx`, `src/entry-server.tsx`, `vite.config.ts` and `public/sitemap.xml`.

## Adding a component

**A component isn't finished until its docs are.** A pull request that adds a component, or changes its props, includes the docs in the same pull request. `npm test` checks most of this, and the release workflow runs it, so a component with missing docs can't be published.

1. Write the wrapper in `src/extras.tsx`. Compose Base UI parts and apply `px-*` classes, and require a `label` or `children` for the accessible name.
2. Add any new styles to `styles/components.css`. Use tokens (`var(--primary)`, `var(--pixel)`, …), never hard-coded colors.
3. Run `npm run typecheck && npm run build`.
4. Add a page for it in `docs/components/`, for example `docs/components/date-field.md`. Follow the existing pages: a live demo, then **Import**, **Usage** and **Props** sections. The **Import** line must name the component. For a changed component, update its **Usage** and **Props**.
5. Link the page in `docs/SUMMARY.md` (components are listed alphabetically) and in the catalog in `docs/components/README.md`.
6. Add a line for it under `## Unreleased` in the [Changelog](changelog.md).
7. Run `npm test`.
8. After the release that includes it, add its live demo, as described in [Live demos](#live-demos), and embed it at the top of the page. Demos build from the published package, so they can't be added earlier.

`test/docs.test.mjs` fails when:

* a `Pixel*` component has no page with an import line for it,
* a page is missing from `docs/SUMMARY.md` or the catalog,
* a page has no live demo, once its component is older than the latest release,
* a page embeds a demo that isn't in `gitbook-integration/frame/demos/demos.json`, or that file lists a demo with no `.tsx` file.

It doesn't check that the page's text is right, so review that by hand.

## Adding or changing a palette

1. Edit `presets` in `src/theme.ts`. Each mode has 8 colors in this order: background, card, foreground, muted-foreground, secondary, primary, primary-foreground, accent.
2. Run `npm run build && npm test`. The contrast test fails if any text pair drops below 4.5:1.
3. Update `docs/design-system/palettes.md`.
4. Run `npm run covers`, so the cover images show the new palette.

## Trying a build in another project

```bash
npm pack
cd ../my-app
npm install ../pixel-foundry/ai-atlaas-pixel-foundry-0.1.0.tgz
```

## Publishing

Releases are automated with two workflows. `main` only accepts changes through pull requests, so each release is a pull request too.

**While you work:** list each change under a `## Unreleased` heading at the top of the [Changelog](changelog.md), in the same pull request as the change. Add the heading if it isn't there. Those lines become the release notes.

**To release:**

1. In the repository's **Actions** tab, run **Prepare release** and pick `patch`, `minor` or `major`. It bumps the version in `package.json` and `package-lock.json`, renames `## Unreleased` to `## <version> (<date>)`, pushes a `release-<version>` branch and opens a `Release <version>` pull request. It stops without changing anything if the `## Unreleased` section is missing or empty.
2. Review and merge the pull request.
3. Merging starts **Publish to npm**. It sees that the version has no `v<version>` tag yet, waits for approval in the `production` environment, and publishes. Approve it from the run page (**Review deployments**).
4. After the publish succeeds, the same run tags the commit `v<version>`, creates the GitHub Release with the changelog section as its notes, and redeploys the docs demos with the new version (see [Live demos](#live-demos)).
5. Add live demos for the components this release added, in a new pull request. `npm test` starts failing for any of them at the next release.

Opening the pull request in step 1 needs **Allow GitHub Actions to create and approve pull requests** in **Settings → Actions → General**. Without it, the workflow still pushes the branch, and its run summary links to a page where you open the pull request with one click.

Both scripts the workflows use also run locally. `node scripts/prepare-release.mjs patch` makes the same changes to your working copy, and `node scripts/release-notes.mjs <version>` prints a version's notes.

Publishing a GitHub Release by hand still works too: it publishes the release's tag, after checking that the tag matches the version in `package.json`. It doesn't redeploy the demos, so run **Deploy demos** from the Actions tab afterwards.

`prepublishOnly` type-checks, builds and tests the package before uploading, so a failing check stops the release. A version number can never be reused on npm, and a version can only be unpublished within 72 hours.

The workflow uses npm **trusted publishing**: npm verifies the workflow through GitHub's OIDC token, so no npm token is stored in the repository. The trusted publisher is configured in the package's settings on npmjs.com, for the `AI-Atlaas/pixel-foundry` repository, the `publish.yml` workflow and the `production` environment. The publish job runs in the GitHub environment `production` to match. If the workflow file or the environment is renamed, update that setting too.

The `production` environment has a required reviewer, set in **Settings → Environments**, so every publish waits for approval. Remove the reviewer there to publish without approval.

The package is published under the **AI Atlaas** npm organization as `@ai-atlaas/pixel-foundry`. `publishConfig.access` is set to `public` in `package.json`, because scoped packages are private by default.

## Cover images

The cover images at the top of the README and the docs home are drawn with the package itself. `scripts/covers/covers.tsx` lays out both images with the real components, and `npm run covers` bundles it from `src/`, opens it in headless Chrome and saves each image at 2x. It also draws the landing's share image, with the logo and the crucible from `landing/src/`, at 1200×630, the size its `og:image` tags give.

The component and palette counts come from the code, so run `npm run covers` after adding a component or a palette, or after any change that alters how the components look. To change what the images show, edit `covers.tsx` and `covers.css` in `scripts/covers/`.

The script needs Chrome, Chromium or Edge. If it can't find one, set `CHROME_PATH` to the browser's executable. Fonts and image sizes can differ slightly between systems, so check the images before committing them.

## Docs

The `docs/` folder is synced to GitBook with site-wide **Git Sync**, using `docs/` as the Project directory. `docs/gitbook-docs.yaml` describes the site's sections and maps the Pixel Foundry space to the `docs/` folder. `docs/README.md` is the home page and `docs/SUMMARY.md` defines the navigation.

Edits made in GitBook come back as commits on `main`, so pull before editing the docs locally.

## Live demos

Each component page starts with a live demo. Two parts in `gitbook-integration/` make this work:

* **The demos** are a small static site on GitHub Pages, at [ai-atlaas.github.io/pixel-foundry](https://ai-atlaas.github.io/pixel-foundry/). Each demo is a page with the compiled demo, React, Base UI, the package's CSS and its fonts. Nothing is installed or built when a docs page opens.
* **The GitBook integration** `pixel-foundry` adds a **Pixel Foundry demo** block that embeds one of those pages. It's published privately to the GitBook organization that owns these docs. The block reads the demo list from Pages, so it only needs publishing again when the block itself changes.

In Markdown, a block is one line, where `demo` is the demo's id:

```
{% @pixel-foundry/demo demo="select" %}
```

In the GitBook editor, insert it from the ( ⌘ + / ) menu and pick the demo from the block's menu.

The **Deploy demos** workflow (`.github/workflows/demos.yml`) builds and deploys the demos. It runs after every release, when the demos change on `main`, and by hand from the Actions tab. It always builds with the package version in the root `package.json`, as published on npm, so the demos show what people can install. GitBook re-reads the demo list about once an hour, so a change can take that long to appear in the docs.

| Path in `gitbook-integration/` | What it is |
| --- | --- |
| `frame/demos/<id>.tsx` | One demo per file. Each default-exports a small React component. |
| `frame/demos/demos.json` | The demo list: `id`, menu `title`, minimum frame `height` in pixels (room for its popup), and `top: true` to pin popup demos near the top. |
| `frame/main.tsx`, `frame/frame.css` | The page inside the frame: the light/dark toggle, auto-height, and layout helpers such as `demo-row`, `demo-stack` and `demo-wide`. |
| `scripts/build-pages.mjs` | Builds the demos into `out/` (ignored by Git): `frame.html`, `assets/`, `demos.json`, and an `index.html` with every demo. |
| `src/index.tsx` | The GitBook block. It reads `demos.json` from Pages and embeds the relay page for the chosen demo. |
| `src/relay.ts` | The relay page the integration serves. It embeds `frame.html?demo=<id>` from Pages and passes the frame's resize messages to GitBook, which only accepts them from its own integration domains. |

To add or change a demo:

1. Write `frame/demos/<id>.tsx` and add it to `frame/demos/demos.json`.
2. Check it locally. This builds the site and serves it the way Pages does, with every demo on one page sized the way GitBook sizes it:

   ```bash
   cd gitbook-integration
   npm install
   npm run preview      # http://localhost:5182/
   npm run typecheck
   ```

3. Merge it to `main`. **Deploy demos** publishes it to Pages.
4. Add `{% @pixel-foundry/demo demo="<id>" %}` to the page.

To change the block itself (`src/index.tsx` or `gitbook-manifest.yaml`), publish the integration again. This needs a GitBook personal access token from an organization member, set once with `npx gitbook auth`, and the organization's ID, the `<id>` in `app.gitbook.com/o/<id>/` (or run `npx gitbook organizations list`). The ID is kept out of the repo, so pass it when publishing:

```bash
GITBOOK_ORGANIZATION=<id> npm run publish-integration
```

Publishing stops with a message if `GITBOOK_ORGANIZATION` is not set. The `organization` value in `gitbook-manifest.yaml` is only a placeholder that this variable replaces.
