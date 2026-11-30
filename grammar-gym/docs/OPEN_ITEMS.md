# Open items and gotchas

## Waiting on decisions

- **F, Continue on "Time's up":** currently leaves the whole exercise (in Form Forge the remaining sentences of that round count as missed; lives left are kept). Confirm with Mike.
- **F, Lane Sort Try again after time-out:** sorted cards stay, only the clock refills. Confirm.
- **Session length / content amount (E/F):** each Gym has 6 Form Forge rows and 6 Lane Sort rows, so the 4-exercise session uses 3-card Lane Sort rounds, which feel short. For two full 6-card Lane Sort rounds, each Gym needs 6 more Lane Sort rows (or make a session 2 exercises). Mike is syncing with Maša.
- **Lane Sort copy says "noun"** ("Drag each noun…", "All 3 nouns sorted") but Gym 1 cards are phrases ("Ana i ja") and Gym 2 cards are sentences ("Dobro sam."). Needs non-noun UI copy from Mike.
- **Title verb:** Figma says "Pick the correct word"; Maša proposed "Choose the correct word / ending" (used in E/F). Align with Lokalise.
- **Learn the rule example box** (`teach_example`) isn't in Figma yet; styled like the info sheet example.
- **Content checks for Maša:** "Pitanje je dobr___" has 2 options (others 3); "On + -a = Ona" (Gym 5) may clash with "ona" (she); Gym 5 lane labels ("ovaj / onaj") wrap; Gym 2 Lane Sort cards have no English.

## Assets

- The Claude chat couldn't download from figma.com, so D–F use **1× PNG renders** of Figma frames (Learn header/path/nav, Review list/nav, Gym bottom sheet, completed tile, `ic-grammargym-96`, Ling + Gaia complete art). They look soft on high-DPI phones. If Claude Code can reach Figma (Figma MCP + downloads), replace them with the official SVGs/2× exports; ids are in `runtime.js` `PNG_IDS`.
- Small icons (close, settings, back, flag, tip sparkle) are inline SVG look-alikes; `ic-info-24-light` (info) is the official SVG; the grip icon was redrawn from its official 16 px PNG grid.
- The Learn tab path is a static image: only the Grammar Gym tile is interactive; the flag overlays the Figma flag for cz/it (D).

## Lokalise

- New in G: `txt_grammar_gym_feedback_help` = "For help, tap on the info icon to learn more about the rules." (added by Mike).

- Proposed keys from October: `reference/lokalise-proposed-keys-oct-2026.md` (project "Ling Label").
- New in F: `txt_grammar_gym_lane_sort_time_up_hint` = "Sort the rest of the cards before the time runs out."
- Form Forge hints introduced in E (not keyed yet): "Look at who the sentence is about. Tap ⓘ for the rule." / "Check the noun's gender first, then pick the ending. Tap ⓘ for the rule."
- Changed: `txt_grammar_gym_lane_sort_left` = "%d of %d" (was "… left"); Lane Sort wrong card "Wrong lane."
- `btn_try_again` was **not** found in Lokalise on 27 Nov although the UI uses "Try again" on several panels.
- Test-only strings (Prototype settings sheet) are not app copy — don't key them.

## Things not to "fix"

- Answers are deliberately hidden after mistakes and on Time's up (F). G shows the content `feedback` only when practising after Out of lives.
- The settings cog's "Prototype settings" sheet is test-only by design.
- `?lang=` is ignored on E/F (Serbian only) and on test pages that start with a picker.
- A–C use a 402 × 874 frame; D–F 390 × 844. Don't unify unless asked.
