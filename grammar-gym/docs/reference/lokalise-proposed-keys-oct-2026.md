# Grammar Gym — proposed Lokalise keys

Made with Minh's generate-translation-keys skill (generator + verifier), from the Grammar Gym prototype canvas. **Nothing has been created in Lokalise.**

**65 new keys · 4 reused · verifier: no blockers.** Tag: `Grammar Gym`. Payload: `payload.json` (5 batches of ≤15, all 4 filenames and platforms set).

## Before anything is created

1. **Full duplicate check still needed.** Only 6 app strings could be checked against `defaultLabels.json` here. In Claude Code, run the skill's corpus/Lokalise step (`fetch_corpus.sh` or a Lokalise dump) and re-run `generate_keys.py` + `verify_labels.py`. Likely existing already: *Next, Try again, Soon, Accuracy, Time, Report a problem*.
2. **Approve the names below** — the skill requires a human yes; names are permanent once 80 languages translate them.

## Reused (no new key)

| Key | Copy | Where |
|---|---|---|
| `setting_txt_changeLanguage` | Change language | Start |
| `btn_check` | Check | All exercises |
| `writing_txt_excellent` | Excellent! | All exercises |
| `btn_continue` | Continue | All exercises |

## New keys

| Key | English | Screen |
|---|---|---|
| `txt_grammar_gym_language_title` | Choose a language | Language picker |
| `txt_desc_grammar_gym_language` | Grammar Gym loads its Case Dial content from the language you pick. | Language picker |
| `txt_grammar_gym_language_soon` | Soon | Language picker |
| `txt_grammar_gym_title` | Grammar Gym | Start |
| `txt_grammar_gym_exercise_count` | %1$s · %2$d exercises | Start |
| `txt_grammar_gym_lives_each` | %d lives each | Start |
| `txt_grammar_gym_timed_rounds` | %d timed rounds | Start |
| `txt_grammar_gym_form_forge` | Form Forge | Start |
| `txt_grammar_gym_skill_verb_endings` | Verb endings | Start |
| `txt_grammar_gym_sentence_snap` | Sentence Snap | Start |
| `txt_grammar_gym_skill_word_order` | Word order | Start |
| `txt_grammar_gym_case_dial` | Case Dial | Start |
| `txt_grammar_gym_skill_cases` | Cases | Start |
| `txt_grammar_gym_lane_sort` | Lane Sort | Start |
| `txt_grammar_gym_skill_gender` | Gender | Start |
| `btn_start_workout` | Start workout | Start |
| `txt_grammar_gym_language_grammar` | %s grammar | Learn the rule |
| `btn_back_to_languages` | Back to languages | Learn the rule |
| `btn_previous_card` | Previous card | Learn the rule |
| `txt_grammar_gym_card_of` | Card %1$d of %2$d | Learn the rule |
| `btn_next` | Next | Learn the rule |
| `btn_start_practice` | Start practice | Learn the rule |
| `btn_close_exercise` | Close exercise | Header (screen reader) |
| `txt_grammar_gym_exercise_of` | Exercise %1$d of %2$d | Header (screen reader) |
| `txt_grammar_gym_lives_left` | %1$d of %2$d lives left | Header (screen reader) |
| `txt_grammar_gym_seconds_left` | %d seconds left | Header (screen reader) |
| `txt_grammar_gym_time_is_up` | Time is up | Header (screen reader) |
| `txt_grammar_gym_not_quite` | Not quite | Answer feedback (all exercises) |
| `txt_grammar_gym_times_up` | Time’s up | Answer feedback (all exercises) |
| `btn_try_again` | Try again | Answer feedback (all exercises) |
| `btn_report_a_problem` | Report a problem | Answer feedback (all exercises) |
| `txt_grammar_gym_answer` | Answer: %s | Answer feedback (all exercises) |
| `txt_grammar_gym_form_forge_title` | Finish the verb | Form Forge |
| `txt_grammar_gym_sentence_snap_title` | Build the sentence | Sentence Snap |
| `txt_grammar_gym_pattern_subject_optional` | Pattern: subject (optional), verb, adjective | Sentence Snap |
| `txt_grammar_gym_pattern_subject_verb_adjective` | Pattern: subject, verb, adjective | Sentence Snap |
| `txt_grammar_gym_your_sentence` | Your sentence | Sentence Snap |
| `txt_grammar_gym_case_dial_title` | Spin to the right case | Case Dial |
| `txt_grammar_gym_case_dial_title_classifier` | Spin to the right classifier | Case Dial |
| `txt_grammar_gym_case_dial_retry_hint` | Look at the noun again and spin to another form. | Case Dial |
| `btn_previous_case` | Previous case | Case Dial |
| `btn_next_case` | Next case | Case Dial |
| `txt_grammar_gym_answer_with_case` | Answer: %1$s (%2$s) | Case Dial |
| `txt_grammar_gym_lane_sort_title` | Drag each noun into the lane that matches it | Lane Sort |
| `txt_grammar_gym_lane_sort_left` | %1$d of %2$d left | Lane Sort |
| `txt_grammar_gym_lane_sort_all_placed` | All placed | Lane Sort |
| `txt_grammar_gym_lane_sort_drop_here` | Drop here | Lane Sort |
| `txt_grammar_gym_lane_sort_wrong_ending` | Not that lane. Check the ending. | Lane Sort |
| `txt_grammar_gym_lane_sort_wrong_classifier` | Not that lane. What kind of thing is it? | Lane Sort |
| `txt_grammar_gym_lane_sort_lane_hint` | %1$s, %2$s. Tap to put %3$s here | Lane Sort |
| `txt_grammar_gym_lane_sort_all_correct` | All %d nouns sorted, no slips. | Lane Sort |
| `txt_grammar_gym_lane_sort_all_sorted` | All sorted | Lane Sort |
| `txt_grammar_gym_lane_sort_watch_one` | %1$d of %2$d right first time. Watch this one: %3$s. | Lane Sort |
| `txt_grammar_gym_lane_sort_watch_many` | %1$d of %2$d right first time. Watch these: %3$s. | Lane Sort |
| `txt_grammar_gym_lane_sort_time_up` | You sorted %1$d of %2$d. | Lane Sort |
| `txt_grammar_gym_results_title` | Workout complete! | Results |
| `txt_desc_grammar_gym_results` | %s · Grammar Gym | Results |
| `txt_grammar_gym_xp_earned` | XP earned | Results |
| `txt_grammar_gym_accuracy` | Accuracy | Results |
| `txt_grammar_gym_time` | Time | Results |
| `txt_grammar_gym_result_correct` | %s, correct | Results |
| `txt_grammar_gym_result_missed` | %s, missed | Results |
| `btn_train_again` | Train again | Results |
| `txt_grammar_gym_out_of_lives_title` | Out of lives | Out of lives panel |
| `txt_desc_grammar_gym_out_of_lives` | You used all %d lives on this exercise. Try it again, or continue to the next exercise. | Out of lives panel |

## Decisions for you

- **Not quite** vs existing `error_txt_game_wrong` = *Not quite right*. Reuse that key (changing the copy) or keep the new one?
- **Time’s up** (feedback title) and **Time is up** (timer, screen reader) are near-duplicates. Suggest one key.
- **Try again** is used both as the feedback line and the button — mapped to one key, `btn_try_again`.
- **Hard-coded numbers made placeholders:** *3 lives each*, *2 timed rounds*, *4 exercises*, *of 3 lives left*, *all 3 lives*. These need plural handling (singular/plural key pairs, as the app does elsewhere, or Lokalise plurals).
- **Sentences the prototype builds in code** were turned into full templates so translators get whole sentences: *Answer: %s*, *Answer: %1$s (%2$s)*, *%s, correct / missed*, the Lane Sort lane hint, and *Watch this one / these* (split into two keys).
- **Screen names** (`ViewGrammarGym*.tsx`) are placeholders — there is no code yet. They only appear in key notes.

## Not included (course content, not app labels)

Grammar rule cards, exercise prompts and answers, feedback notes per item, case names (*Nominative…*), lane labels (*masculine/feminine/neuter*), word glosses, S/V/A role letters, and language names. These come from each language's content sheet. Also left out: the language-picker body line (*Grammar Gym loads its Case Dial content…*) is included but reads as prototype wording — worth a copy pass.
