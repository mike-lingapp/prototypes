# Versions

Each version is one root component (`GymFlow*`) plus an entry page for internal use (`<letter>/`) and one for participants (`test-<letter>/`). Test pages run with `mode: 'test'`.

Frame size: A–C are 402 × 874; D–G are 390 × 844 (1:1 with Figma).

## Summary

| Version | Root | What it tests | Languages | Test page starts on |
|---|---|---|---|---|
| A | `GymFlow` | Full lesson, 6 games, mixed grammar topics | sr cz de th it fr | Language picker |
| B | `GymFlowB` | Noun gender only, 4 games (Lane Sort, Form Forge, Case Dial, Gender Match) | sr cz it | Language picker |
| C | `GymFlowC` | 2 games played twice (Form Forge, Lane Sort, Form Forge, Lane Sort), no crowns | sr cz it | Language picker |
| D | `GymFlowD` | C on the Figma navigation: Learn tab tile → sheet → Learn the rule → 4 exercises → Results → Complete → tile completed | sr cz it (flag) | Learn tab |
| E | `GymFlowE` | D with real Serbian Ling Studio content, 5 Gyms (one per tile) | sr | Learn tab |
| F | `GymFlowF` | E + new timer rule (time-out costs a life, Time's up can be retried) | sr | Learn tab |
| G | `GymFlowG` | F + error feedback in Form Forge (generic help line with lives left; content feedback when practising after Out of lives) | sr | Learn tab |

URL hash per screen (for Useberry success URLs): `#learn-tab`, `#review-tab`, `#grammar-exercises` (E/F Gym list), `#language-picker`, `#learn-the-rule`, `#start`, `#game-1` … `#game-N`, `#results`, `#complete`.

## Components per version

| Version | Components |
|---|---|
| A | GymFlow, ProtoCaseDial, GymHeader, GymInfoSheet, GymTimerRing, ProtoComplete, ProtoEarDetective, ProtoFormForge, ProtoGrammar, ProtoGymList, ProtoLaneSort, ProtoLanguage, ProtoLearn, ProtoResults, ProtoReview, ProtoSentenceSnap, ProtoStart, ProtoVerbMatch |
| B | GymFlowB, ProtoCaseDialB, GymHeader, GymInfoSheet, GymTimerRing, ProtoComplete, ProtoFormForgeB, ProtoGrammar, ProtoGymListB, ProtoLaneSortB, ProtoLanguageB, ProtoLearn, ProtoResultsB, ProtoReview, ProtoStartB, ProtoVerbMatchB |
| C | GymFlowC, ProtoComplete, ProtoFormForgeC, GymHeaderC, GymInfoSheet, GymTimerRing, ProtoGrammar, ProtoGymListB, ProtoLaneSortC, ProtoLanguageB, ProtoLearn, ProtoResultsC, ProtoReview, ProtoStartC |
| D | GymFlowD, LearnD, ReviewD, ProtoLanguageD, ProtoGrammarD, ProtoStartD, ProtoFormForgeD, ProtoLaneSortD, ProtoResultsD, ProtoCompleteD, GymHeaderD, GymInfoSheetD, GymTimerRingD |
| E | GymFlowE, GymListE, LearnD, ReviewD, ProtoGrammarE, ProtoStartE, ProtoFormForgeE, ProtoLaneSortD, ProtoResultsE, ProtoCompleteD, GymHeaderD, GymInfoSheetD, GymTimerRingD |
| F | GymFlowF, GymListE, LearnD, ReviewD, ProtoGrammarE, ProtoStartE, ProtoFormForgeF, ProtoLaneSortF, ProtoResultsE, ProtoCompleteD, GymHeaderD, GymInfoSheetD, GymTimerRingD |
| G | GymFlowG, GymListE, LearnD, ReviewD, ProtoGrammarE, ProtoStartE, ProtoFormForgeG, ProtoLaneSortF, ProtoResultsE, ProtoCompleteD, GymHeaderD, GymInfoSheetD, GymTimerRingD |

Shared-component warnings: `ProtoLaneSortD` is used by D **and** E; `GymHeaderD`, `GymInfoSheetD`, `GymTimerRingD`, `LearnD`, `ReviewD`, `ProtoCompleteD` by D, E, F and G; `ProtoLaneSortF`, `ProtoGrammarE`, `ProtoStartE`, `ProtoResultsE`, `GymListE` by F and G (E too for the E ones); `ProtoGrammar`, `GymInfoSheet`, `GymTimerRing`, `ProtoLearn`, `ProtoReview`, `ProtoComplete` by A, B and C.

## Rules that hold across versions

- **Lives:** 3 per exercise. Header shows the Foundations `LifeCounter` (56 × 18, three cells).
- **Wrong answer with lives left:** "Not quite" panel, label "Try again" + a hint, button Try again. The right answer is never shown after a mistake.
- **Out of lives:** panel "Out of lives" (no empty-lives graphic since C), buttons Continue (text) + Try again. Try again = practice: lives stay 0, clock refills, mistakes only flash; the exercise counts as missed. Continue = move to the next exercise, counted as missed.
- **Timer:** 60 s per exercise (per Form Forge round in E/F). Pauses while any sheet or panel is open (info, quit, settings, feedback).
- **Quit (✕):** "Quit exercise" sheet; Quit returns to where the learner came from.
- **Results:** accuracy = average of each exercise's share (Lane Sort = right first time / cards; Form Forge = right first time / sentences in E/F); lives left per exercise; total time. No crowns from C on.
- **Train again:** replays the same exercises untimed.
- Reload resets everything (all state is client-side).

## Version details

### A (`a/?lang=xx`, `test-a/`)
Six games (Form Forge, Sentence Snap, Case Dial, Lane Sort, Ear Detective, Verb Match), crowns on Results, Learn/Review tabs in app mode. Ear Detective uses browser text-to-speech.

### B (`b/?lang=xx`, `test-b/`)
Noun gender in Serbian, Czech, Italian. Lane Sort, Form Forge, Case Dial, Gender Match.

### C (`c/?lang=xx`, `test-c/`)
- Form Forge with a word bank (auto-layout, wraps); a picked word leaves a same-size placeholder and moves into the gap; Check enables once filled.
- Lane Sort: finishing with lives left is always green; Out of lives panel inside the game; Try again resets the timer; cards in random order.
- Results: pink Gym illustration, no crowns. Complete screen kept.

### D (`d/?lang=xx`, `test-d/`)
- Learn tab built from Figma renders (header, path, nav), pink Gym tile on the path; tapping it opens the bottom sheet → Start → Learn the rule (2 cards) → Start → FF, LS, FF, LS → Results → Complete (+200) → Learn tab with the tile completed (blue check). Opens scrolled to the current lesson.
- Review tab (Figma render) → Grammar Gym row also starts the lesson.
- Flag opens the sr/cz/it picker (each course remembers its completed tile).
- Form Forge: challenge container with an inline dotted gap (leading/middle/trailing, wraps with the text; fills only when right), translation line, separate drop box, word bank. Title from UI, description from content.
- Lane Sort: `LaneSort/NounCard` spec (wrong state: red + "Wrong lane." for 700 ms total — shakes 350 ms, holds 350 ms — then back to blue; lane flashes red 700 ms; costs a life; answer not shown). Counter "%d of %d".
- Header: ✕, timer pill, settings cog; progress + LifeCounter. Info button uses `ic-info-24-light`.
- Description line under the title in both games (topic for now). **Settings cog** opens a test-only "Prototype settings" sheet with a "Show exercise description" switch (not an app feature).

### E (`e/`, `test-e/`)
- D's flow with the Serbian Ling Studio content (see `CONTENT.md`). Serbian only (flag does nothing).
- One Gym = one session = one tile. Learn tab tile = Gym 1 (after Unit 2). Review › Grammar Gym opens the Gym list (Figma `ViewGrammarGymList`) with all five Gyms; each row shows "Unit N · new / completed".
- Session: Form Forge (sentences 1–3) → Lane Sort (3 cards) → Form Forge (sentences 4–6) → Lane Sort (other 3 cards). Every sheet row is played once.
- Form Forge options are shuffled per sentence (fixed 27 Nov: before that the right answer was always first in the bank, because the sheet lists it first).
- Form Forge: title from `mode` ("Choose the correct word" / "Choose the correct ending"); in ending mode the stem sits in the sentence next to the gap, "-" shows as "no ending"; capitalises a gap at sentence start; "Meaning:" uses `translation`; the Try again hint is a fixed line per mode (never the answer).
- Learn the rule: card 1 = section 1, card 2 = section 2 (rule, table, example box, tips). Each game's ⓘ opens its section's card.

### F (`f/`, `test-f/`)
E plus the timer rule:
- Time running out costs a life. "Time's up" panel: label "Try again" + hint, text button **Continue**, primary **Try again**. No answer is shown. Try again refills the clock (same sentence in Form Forge; sorted cards stay in Lane Sort). Last life → Out of lives (same rules as before).
- Form Forge: if an answer is in the gap but not checked when time runs out, it is checked automatically — right = "Excellent!" with no life lost; wrong = Time's up (life lost).
- Continue on Time's up leaves the exercise, keeping the lives left (assumption — confirm with Mike).

### G (`g/`, `test-g/`) — latest
F plus error feedback in Form Forge (Figma Ling App Layouts, Grammar exercises: Form Forge 11 and 13). Lane Sort unchanged from F.
- Wrong answer with lives left: "Not quite", label "Try again", line "For help, tap on the info icon to learn more about the rules." (Lokalise `txt_grammar_gym_feedback_help`). No answer, no rule hint, no Continue; only Try again.
- Out of lives: unchanged (Continue / Try again; Try again = practice, not scored).
- Wrong answer while practising (after Out of lives): "Not quite", label "Try again", line = the sentence's `feedback` column from the Serbian Ling Studio sheet; Continue + Try again.
- Time's up: unchanged from F (per-mode hint).
