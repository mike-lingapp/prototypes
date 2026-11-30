# How the site works

A plain static site. No build step, no server code, no dependencies beyond Preact (vendored).

```
grammar-gym/   (inside the prototypes repo)
  index.html              internal link list (not for participants)
  README.md               short hosting notes
  .nojekyll               keeps GitHub Pages from running Jekyll
  runtime.js              renderer for the .dc.html components
  vendor/preact.min.js    Preact 10.24.3 (MIT, licence alongside)
  components/*.dc.html    every screen, one file each (shared across versions)
  assets/<id>.svg|png     illustrations and Figma renders, named by asset id
  a/ … f/index.html       internal entry pages (app navigation)
  test-a/ … test-f/       participant entry pages (mode: 'test')
```

## Entry pages

Each `index.html` draws a phone frame (`#phone`), scales it to the window, loads Preact and `runtime.js`, then calls:

```js
GymRuntime.start({ root: 'GymFlowF', langs: ['sr'], games: 4, mount: '#phone', mode: 'test' });
```

- `root`: the flow component for that version.
- `langs`: allowed `?lang=` values (first is the default).
- `games`: number of exercises (used to name `#game-N`, `#results`, `#complete` in the URL hash).
- `mode`: `'test'` for participant pages (omit for internal).
- Frame size is set in the page's CSS and `fit()` (402 × 874 for A–C, 390 × 844 for D–F).
- `<!-- USEBERRY SNIPPET -->` marks where the Useberry tracking code goes (inside `<head>`).

## runtime.js

- Fetches `components/<Name>.dc.html` for the root and, recursively, every `<dc-import name="…">`.
- Injects each component's `<helmet>` (fonts, styles) once into `<head>`.
- Compiles the markup to Preact: `{{path}}` bindings, `<sc-if value>`, `<sc-for list as>`, `<dc-import>` (kebab-case attributes → camelCase props).
- Evaluates the `<script data-dc-script>` class (`class Component extends DCLogic`, `renderVals()` returns the values the markup binds to). `data-props` JSON provides default props.
- Rewrites `/_blob/<id>` asset URLs to `assets/<id>.svg`, or `.png` for ids listed in `PNG_IDS` (D-era Figma renders).
- Root wrapper: reads `?lang=`, and mirrors the flow's `state.step` into the URL hash (`screenName()`).

## The .dc.html format (enough to edit safely)

```html
<x-dc>
  <helmet> fonts + <style> </helmet>
  <div style="…">{{title}} <sc-if value="{{hasDesc}}">…</sc-if>
    <sc-for list="{{items}}" as="it"><button onClick="{{it.pick}}">{{it.label}}</button></sc-for>
    <dc-import name="GymHeaderD" lives="{{lives}}" on-close="{{close}}"></dc-import>
  </div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"lives":{"editor":"int","default":3}}'>
class Component extends DCLogic {
  renderVals() { return { title: '…', close: () => this.props.onClose && this.props.onClose() }; }
}
</script>
```

- Bindings are dotted lookups only (`{{fb.title}}`), never expressions: compute in `renderVals()`.
- All styling is inline; colours and sizes come from Figma tokens (comments name the Figma component).
- Components keep their own state (`this.state`, `setState`) and talk up through callback props (`onFinish`, `onClose`, `onSettings`).

## Flow components (`GymFlow*`)

Hold the whole run: `step` (`'tab'`, `'review'`, `'list'`, `'lang'`, `'learn'`, `0` start, `1…N` games, `N+1` results, `N+2` complete), results per exercise, timers, lives mode (`timedRun`), completed Gyms, test-only settings. Content constants live at the top of the script (`GYMS` in E/F, `GENDER_D` in D, etc.).

## Adding a new version (e.g. G)

1. Copy the closest flow (`GymFlowF.dc.html` → `GymFlowG.dc.html`) and only the components that change (`ProtoFormForgeF` → `ProtoFormForgeG`); point the new flow's `<dc-import>`s at the copies.
2. Copy `f/` → `g/` and `test-f/` → `test-g/`; change `root:` (and `langs`/`games` if needed) and the `<title>`.
3. Add both links to `index.html` and a row to `README.md`.
4. Run `tools/smoke_test.js`, then commit.

## Testing

`tools/smoke_test.js` (Playwright) opens every entry page, checks for script errors, and walks the first screens. For timer behaviour use Playwright's fake clock (`page.clock.install()` then `page.clock.runFor(61000)`) instead of waiting 60 s.

## Known runtime limits

- Assets from Figma in D–F are 1× PNG renders (see `OPEN_ITEMS.md`).
- Fonts load from Google Fonts; offline they fall back to system fonts.
