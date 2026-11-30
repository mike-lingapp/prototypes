# Content

## Sources

| Versions | Content | Where it lives |
|---|---|---|
| A–C | Draft content per language (sr, cz, de, th, it, fr) written for the prototype | Constants at the top of `GymFlow.dc.html`, `GymFlowB.dc.html`, `GymFlowC.dc.html` |
| D | Noun gender in sr / cz / it (2 Form Forge items, 2 Lane Sort sets per language) | `GENDER_D` in `GymFlowD.dc.html` |
| E, F | **Serbian Ling Studio content** by Maša: "Serbian Grammar Gym – One Topic per Gym, Units 1-10" (Google Sheet `1YQnPI8C7Lq2_ZlMB4KH6cUUP-gHsfpxakv4XqSx8Ofs`) | `GYMS` in `GymFlowE.dc.html` / `GymFlowF.dc.html`; copy in `reference/ling-studio-content-sr.json` |

All content is a draft for the language teams. Don't edit target-language text; flag issues to Mike.

## Ling Studio sheet format (agreed at the hackathon, already being implemented — don't change it)

**Gyms tab** (one row per section; a Gym has 2 sections): `gym_id`, `after_unit`, `unit_title`, `section_order`, `section_id`, `exercise_type` (form_forge / lane_sort), `topic`, `teach_heading`, `teach_rule`, `teach_table` (rows separated by ` // `, cells by ` = `), `teach_example` (`target = English (U5)`), `teach_tip` (` // `-separated), `exercise_ids`.

**Exercises tab** (one row per exercise): `exercise_id`, `exercise_type`, `prompt` (sentence with `___` + English in trailing brackets), `before_gap` (stem in ending mode), `after_gap`, `correct`, `wrong_1…5`, `full_answer`, `translation` (`full sentence = English`), `feedback`, `group_id` (= section_id), `option_order` (Lane Sort lanes: `label (description) | …`), `mode` (whole_word / ending), plus unused-for-now columns (`also_correct_*`, `*_label`, `gender`, `source_words`, …).

## How E/F use it

- **Gym = session = one tile.** 5 Gyms (after Units 2, 4, 6, 8, 10). Learn tile = SR-GYM01; Review › Grammar Gym lists all five.
- **Learn the rule:** card 1 = section 1 (`teach_heading`, `teach_rule`, `teach_table`, `teach_example`, `teach_tip`), card 2 = section 2.
- **Form Forge** (6 rows per Gym → two rounds of 3): sentence and translation split from `prompt`; gap at `___`; ending mode puts `before_gap` (stem) before the gap and shows "-" as "no ending"; options = `correct` + `wrong_*`, shuffled per sentence so the right answer is never in a fixed position (the sheet lists it first); "Meaning:" from `translation`; `feedback` is **not** shown after mistakes in E/F (it gives the answer away) — the Try again hint is a fixed line per mode. In G, `feedback` is shown only on mistakes while practising after Out of lives; with lives left G shows a generic help line.
- **Lane Sort** (6 rows per Gym → two rounds of 3, one card per lane first): lanes from `option_order`; card word/English from `prompt`; lane = position of `correct` in the lanes.
- **Description** line under exercise titles = Gym `topic` (no description column yet).
- **Exercise titles** come from the UI: Form Forge by `mode` ("Choose the correct word" / "Choose the correct ending"); Lane Sort "Drag each noun into the lane that matches it".

## Regenerating the content

1. Export the sheet as `.xlsx` (Drive › Download › Microsoft Excel).
2. `python3 tools/sheet_to_content.py path/to/sheet.xlsx > content-sr.json`
3. Replace the `const GYMS = …;` line in the flow component(s) with the new JSON (keep it on one line), or ask Mike which version should get the new content (new version letter if the old one is in a study).

Planned content changes (from Mike's notes): target and source text will get separate columns instead of being parsed out of `prompt`, and a description column will be added; update `sheet_to_content.py` when the sheet changes.
