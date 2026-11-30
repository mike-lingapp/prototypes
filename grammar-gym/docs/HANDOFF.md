# Grammar Gym prototype — handoff to Claude Code

> **Note (30 Nov 2026, Claude Code):** this is the original handoff from the Cowork chat, kept for reference. It assumed the site lived in a `grammar-gym-site/` subfolder; in the repo it actually lives at the root. The handoff's site files were merged into the root (version F added), docs moved to `docs/grammar-gym/`, tools to `tools/`. On 30 Nov 2026 everything moved to the `mike-lingapp/prototypes` repo (this site is in `grammar-gym/`, docs in `grammar-gym/docs/`, tools in `grammar-gym/tools/`); the old repo redirects. See `HOSTING.md` for URLs and `CLAUDE.md` at the repo root for working rules.

This package hands the Grammar Gym prototype over from the Claude (Cowork) design chat to a Claude Code chat that has GitHub access. Read this file first, then the docs it points to.

**Owner:** Mike (Product Designer, Ling) · **Prepared:** 27 Nov 2026 · **State:** versions A–F built and tested; F is the latest.

## What's in this package

| Path | What it is |
|---|---|
| `README.md` | This file: context, what to do first, rules of the road |
| `VERSIONS.md` | Every version (A–F): what it tests, entry files, behaviour rules, links |
| `ARCHITECTURE.md` | How the static site works (runtime, `.dc.html` components, entry pages, assets) and how to add or change a version |
| `HOSTING.md` | Current GitHub Pages setup, live URLs, Useberry notes, and the plan for hosting several prototypes (Grammar Gym + Ling Wrapped) |
| `CONTENT.md` | Where the content comes from (Ling Studio sheet), how it maps to the screens, and how to regenerate it |
| `OPEN_ITEMS.md` | Known gaps, decisions waiting on people, and things not to "fix" by accident |
| `grammar-gym-site/` | The complete, current static site (all versions A–F). This is what's deployed |
| `tools/sheet_to_content.py` | Rebuilds the Serbian content JSON (versions E/F) from the Ling Studio sheet export |
| `tools/smoke_test.js` | Playwright check: opens every entry page and plays through the start of each flow |
| `reference/` | Lokalise key proposal from October and the Serbian content JSON used in E/F |

## First steps for Claude Code

1. **Compare with what's live.** The repo is `mike-lingapp/ling-grammar-gym-test-2026` (GitHub Pages). The site lives in its `grammar-gym-site/` folder. Diff this package's `grammar-gym-site/` against the repo. This package is newer if they differ (it includes version F, 27 Nov).
2. **Commit the package's `grammar-gym-site/`** to the repo at the same path. Don't rename or move it yet: Useberry studies and shared links point at `…/ling-grammar-gym-test-2026/grammar-gym-site/test-*/`. See `HOSTING.md` before restructuring.
3. **Run `tools/smoke_test.js`** against a local server (`python3 -m http.server` in `grammar-gym-site/`) and again against the live URL after Pages deploys.
4. Then follow `HOSTING.md` for adding Ling Wrapped and other prototypes.

## Rules of the road

- **Never break a live test link.** `test-a/` … `test-f/` and `a/` … `f/` may be inside running Useberry studies. Add new versions as new folders (`g/`, `test-g/`); don't overwrite an existing version's behaviour. If something must move, leave a redirect page at the old path.
- **New behaviour = new version letter.** Mike compares versions side by side and shares specific ones with the team, so changes go into a new letter unless he asks to fix an existing one.
- **Components are shared between versions.** Before editing a component, check which versions import it (`VERSIONS.md` lists them). If a change is only for the new version, copy the component with a new suffix (e.g. `ProtoLaneSortG`) instead of editing the shared one.
- **Figma is the visual source of truth.** File: Ling App Layouts (`zkghGYLHtqRFlMPbyJ0q6b`) — Grammar Gym navigation (node `38340-465003`) and exercises (node `39320-242613`); Foundations (`tlB7IL5vByorb4BkrS0jup`) for atoms like `LifeCounter`. Match Figma specs 1:1 unless Mike says otherwise.
- **Content is a draft** for the language teams (Serbian content by Maša, the content creator). Don't edit Serbian/Czech/Italian copy yourself; flag issues.
- **Only `test-*` pages are for participants.** The root `index.html` is an internal link list.
- **Ask Mike** when a rule is ambiguous; he prefers questions over guesses, and states decisions explicitly.

## Where the design work also lives

The prototype was built on a Claude Design canvas: <https://claude.ai/artifact/8mBVR8QiJtuFiUS1Y76zRo> (pages "Prototype", "Prototype B" … "Prototype F"). The `.dc.html` files in `grammar-gym-site/components/` are copies of the canvas files. From now on, **treat the repo as the source of truth** for the hosted prototype; the canvas may lag behind. If Mike changes something on the canvas, ask him for the updated component files (or to export them), then copy them into `components/`.

## Suggested first message to Claude Code

> I'm handing you the Grammar Gym prototype. Read `README.md`, `VERSIONS.md`, `ARCHITECTURE.md`, `HOSTING.md`, `CONTENT.md` and `OPEN_ITEMS.md` in this folder. Then compare `grammar-gym-site/` with `grammar-gym-site/` in my repo `mike-lingapp/ling-grammar-gym-test-2026`, commit and push the newer files without moving anything, run `tools/smoke_test.js` against the live URL, and propose how to host Grammar Gym next to Ling Wrapped (see `HOSTING.md`). Ask me before restructuring.
