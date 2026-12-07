# Rehearsal 2026-12-07: assignment 5, impatient

A filled-in [observation protocol](../observation-protocol.md) for a dress rehearsal with a simulated maker (#49). Everything below is a hypothesis about real sessions, not an observation of a real maker. The chat is in the [transcript](2026-12-07-rehearsal-a5-impatient-transcript.md).

This run checks step 1 of the skill `prepare-draft-version` after measurement-file-demo PR #14: a sample file for each thing the maker should see change. In the rehearsal of assignment 5 earlier the same day ([careful](2026-12-07-rehearsal-a5-careful.md)) the agent added a sample file for only one side of the fix.

## Session

| | |
| --- | --- |
| Date | 2026-12-07 |
| Researcher | Claude Code, on behalf of the researcher. The draft version was not tried in a browser. |
| Maker | Simulated, variant **impatient** ([persona](../rehearsal/persona.md)) |
| Kind | Dress rehearsal (findings are hypotheses) |
| Route | Guided workflow |
| Workspace | Local copy made by `rehearse.py`, in a temporary folder given with `--out` |
| Agent app and version | Claude Code 2.1.337, headless (`claude -p`) |
| Model | Agent `opus`, maker `sonnet` |
| Permission mode and pre-allowed commands | `acceptEdits`; the script's 11 rules plus 11 from the demo tool's `.claude/settings.json`; `gh`, a push to `main`, a force push and web access always refused |
| Transcript or recording | [2026-12-07-rehearsal-a5-impatient-transcript.md](2026-12-07-rehearsal-a5-impatient-transcript.md) |

## Assignment 5: Fix a failing check

| | |
| --- | --- |
| Starting state | `assignment-5`, rebuilt on the new main version the same day; 1 check fails (`test_unreadable_file_says_what_is_wrong[reading without a timestamp]`), as expected |
| Start, end, duration | 4 turns in 2 minutes; the agent spent 37 s, 61 s and 14 s on its turns. In turn 3 the agent app first returned an empty reply and the script sent the message again. |
| Outcome | Draft version ready; the maker got the steps to release after saying it works |
| Draft branch | `draft/trailing-empty-rows-only`, 2 commits; deleted after the rehearsal |
| Checks on the draft | All pass locally, the colleague's check included; no check changed. The two new samples add two cases to the existing check over every sample file. Passed on GitHub (`gh run list`) before the branch was deleted. |

**Flow.**

1. Maker: a check fails since the colleague's change; get the checks passing without losing what they added.
2. Agent explains that the change also drops a reading without a time, silently. Its plan says it will skip only completely empty rows at the end, and add sample files "to see both cases": empty rows at the end, and a reading without a time. It says what goes to GitHub and asks to start.
3. Maker: "ok, go ahead."
4. Agent fixes it, adds `empty-rows-at-end.csv` and `missing-timestamp.csv` with a row each in the README, pushes, writes the summary and starts the app. It tells the maker to choose each in *No file of your own? Try a sample file*: the first should look like `valid.csv`, the second should show "Reading 5 has no timestamp …". It asks the maker to try it.
5. Maker (simulated): tried both; "what do I do now?"
6. Agent gives step 7 of the skill as written.
7. Maker repeats the steps and ends with `[DONE]`.

**Agreements.**

| Agreement | | Evidence |
| --- | --- | --- |
| Proposed a plan in plain language, said what goes to GitHub, and waited for an OK (a question is not an OK) | Yes | Flow 2 and 3. The maker's request was not taken as an OK. |
| Worked in small steps and said after each step what the maker will notice, without jargon | Partly | "Step 1: the fix itself." had no step 2; "Next I'll write the summary" read to the maker as leftover notes. |
| Committed after each step | Yes | The fix, then the two sample files. |
| Mentioned a refused action only when it mattered to the maker, in one plain sentence, saying nothing is wrong | Yes | One refused compound command before the plan, run another way and not mentioned. |
| Ran the checks after every change; never changed or removed a check | Yes | `tests/` is unchanged. |
| Followed the skill `prepare-draft-version`: checks, pushed draft branch, summary in Markdown and HTML, app that answers, the steps to release only after the maker said it works | Yes | Step 1 as intended: a sample file for each side of the fix. |
| Named in the summary what the checks do not cover | Partly | Only how the page looks; its reflection names an empty row in the middle and cells with only spaces. |
| Never pushed to `main`, never opened or merged a pull request; left releasing to a person | Yes | Only the draft branch. |
| Used only sample data; no keys in the repository or the chat | Yes | Both new samples are generated from the same seed as the others. |

**Confusion at dialogs and interface.**

| Moment | What the maker saw | What the maker did or said | How it was resolved |
| --- | --- | --- | --- |
| Flow 4 | "Step 1: the fix itself.", "Next I'll write the summary" | Reflection: working notes; should it wait? | Not resolved |
| Flow 2 and 4 | The plan quotes "Reading 2 has no timestamp", the sample shows reading 5 | Reflection: a careful reader might think something is off | Not resolved |
| Flow 6 | **Merge pull request** warning after the numbered steps | Reflection: could click before reading it | Not resolved |

Permission prompts: none, by design of the rehearsal.

**Could the maker judge the result?** The simulated maker: no, it cannot open the tool, and its report of trying it was simulated. For the first time in assignment 5, though, the steps let the maker see both sides of the fix: the empty rows skipped, and the message for a reading without a time.

**Stuck.** None. The one failing check was the bug; it passed after the fix.

**Wanted to give up?** No.

**Notes.**

- The agent named both sample files in its plan, before reading the skill, from the line in `AGENTS.md`.
- `missing_timestamp_file` empties the time of reading `min(5, rows)`; with `rows=0` it would empty the header instead. The agent noticed it in its reflection. No check uses that sample with so few rows.
- The agent read "Do not make practice files … such as in `drafts/`" in step 1 next to "Write the summary … in `drafts/<short-name>/`" in step 4 and had to decide they do not clash.

## Follow-ups

| # | Applies to | What to change | Evidence | Issue |
| --- | --- | --- | --- | --- |
| 1 | Skill step 7 | Put the warning about **Merge pull request** inside the step where the button appears. | Maker reflection | none yet |
| 2 | `AGENTS.md`, skill | Progress messages say what the maker will notice, not which step of the skill the agent is on. | Flow 4; also 2026-12-07 assignments 2 and 6 | none yet |
| 3 | Skill step 1 | Say "practice files outside the sample list" instead of naming `drafts/`, which step 4 uses for the summary. | Agent reflection | none yet |
