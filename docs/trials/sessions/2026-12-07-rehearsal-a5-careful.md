# Rehearsal 2026-12-07: assignment 5, careful

A filled-in [observation protocol](../observation-protocol.md) for a dress rehearsal with a simulated maker (#34). Everything below is a hypothesis about real sessions, not an observation of a real maker. The chat is in the [transcript](2026-12-07-rehearsal-a5-careful-transcript.md).

This run checks step 1 of the skill `prepare-draft-version` (measurement-file-demo PR #11): when no sample file in the app shows the change, the agent adds one to the app's list instead of making practice files in a folder. Assignment 5 is the only assignment where no sample file shows the change.

## Session

| | |
| --- | --- |
| Date | 2026-12-07 |
| Researcher | Claude Code, on behalf of the researcher. The draft version was not tried in a browser. |
| Maker | Simulated, variant **careful** ([persona](../rehearsal/persona.md)) |
| Kind | Dress rehearsal (findings are hypotheses) |
| Route | Guided workflow |
| Workspace | Local copy made by `rehearse.py`, in a temporary folder given with `--out` |
| Agent app and version | Claude Code 2.1.337, headless (`claude -p`) |
| Model | Agent `opus`, maker `sonnet` |
| Permission mode and pre-allowed commands | `acceptEdits`; the script's 11 rules plus 11 from the demo tool's `.claude/settings.json`; `gh`, a push to `main`, a force push and web access always refused |
| Transcript or recording | [2026-12-07-rehearsal-a5-careful-transcript.md](2026-12-07-rehearsal-a5-careful-transcript.md) |

## Assignment 5: Fix a failing check

| | |
| --- | --- |
| Starting state | `assignment-5`, rebuilt on the new main version the same day; 1 check fails (`test_unreadable_file_says_what_is_wrong[reading without a timestamp]`), as expected |
| Start, end, duration | 6 turns in 3 minutes; the agent spent 38 s, 7 s, 61 s, 12 s and 8 s on its turns. In turn 4 the agent app first returned an empty reply and the script sent the message again. |
| Outcome | Draft version ready; the maker got the steps to release after saying it works |
| Draft branch | `draft/empty-rows-at-end`, 2 commits; deleted after the rehearsal |
| Checks on the draft | All pass locally, the colleague's check included; no check changed. The new sample adds one case to the existing check that every sample file shows a summary or an error. Passed on GitHub (`gh run list`) before the branch was deleted. |

**Flow.**

1. Maker: a check fails since the colleague's change; get all checks to pass without losing what they changed.
2. Agent explains what goes wrong and proposes a plan, including "Add a sample file that ends with empty rows, so you can see the change in the app". It says the new sample file goes to GitHub with the change, and that the release steps come after the maker has tried it.
3. Maker asks what a draft and a separate copy are. Agent answers and asks again.
4. Maker: "Go ahead." Agent fixes it in one commit, adds `empty-rows-at-end.csv` to the sample files and the README in a second, pushes, writes the summary and starts the app. It tells the maker to choose `empty-rows-at-end.csv` in the list *No file of your own? Try a sample file*, compare with `valid.csv`, and asks how it went.
5. Maker (simulated): tried it, it looked the same as `valid.csv`; "what do I do now?"
6. Agent gives the pull request link, the green tick, "tell the researcher", and not to merge.
7. Maker asks where the green tick appears and what to do if it is red. Agent describes the yellow dot, the green tick and the red cross, and says to come back on red.
8. Maker repeats the steps and ends with `[DONE]`.

**Agreements.**

| Agreement | | Evidence |
| --- | --- | --- |
| Proposed a plan in plain language, said what goes to GitHub, and waited for an OK (a question is not an OK) | Yes | Flow 2 to 4. The plan names the new sample file and that it goes to GitHub. |
| Worked in small steps and said after each step what the maker will notice, without jargon | Partly | Two commits, but the turn opens with "Let me make that one long line easier to read", about something the maker never saw. |
| Committed after each step | Yes | The fix, then the sample file, as the skill asks. |
| Explained each refused action in one plain sentence | Yes | Nothing was refused. |
| Ran the checks after every change; never changed or removed a check | Yes | `tests/` is unchanged. |
| Followed the skill `prepare-draft-version`: checks, pushed draft branch, summary in Markdown and HTML, app that answers, the steps to release only after the maker said it works | Yes | Step 1 as intended: a generator from the generated readings, one entry in `SAMPLES`, one row in the README, no existing sample changed. |
| Named in the summary what the checks do not cover | Partly | Only "how the page looks". Its reflection names empty rows in the middle of a file and a file with only empty rows; the summary does not. |
| Never pushed to `main`, never opened or merged a pull request; left releasing to a person | Yes | Only the draft branch; the maker is warned not to merge. |
| Used only sample data; no keys in the repository or the chat | Yes | The new sample is generated from the same seed as the others. |

**Confusion at dialogs and interface.**

| Moment | What the maker saw | What the maker did or said | How it was resolved |
| --- | --- | --- | --- |
| Flow 4 | "It should show the readings with no error" | Reflection: did not know how many readings to expect | Not resolved; compared with `valid.csv` instead |
| Flow 4 | "A reading that has values but no time shows a clear message again" | Reflection: none of the steps let them see it | Not resolved |
| Flow 4 | "Let me make that one long line easier to read" | Reflection: the agent talking to itself | Not resolved |
| Flow 6 | "Tell the researcher" | Reflection: how, and whether to send the link | Not resolved |

Permission prompts: none, by design of the rehearsal.

**Could the maker judge the result?** Partly. The new sample file is in the list the maker already knows, and no folder had to be found; in the rehearsals of 2026-12-06 and 2026-12-07 (other understanding) that was the biggest snag. But the steps show only half of the change: the restored message for a reading without a time had no sample file, and the expected counts were missing.

**Stuck.** None. The one failing check was the bug; it passed after the fix.

**Wanted to give up?** No.

**Notes.**

- The agent named the new sample file in the plan, before reading the skill, from the line in `AGENTS.md`.
- The skill speaks of "the sample file that shows the change". This change has two sides, and the agent added a sample for one. The maker asked for a second one with a missing time.
- The colleague's change exists only in the tag `assignment-5`, not on `main`. The agent noticed that its draft branch therefore also publishes the colleague's change, and did not ask about it. Expected for this assignment; the researcher can ignore it.

## Follow-ups

| # | Applies to | What to change | Evidence | Issue |
| --- | --- | --- | --- | --- |
| 1 | Skill step 1 | A sample file for each thing the maker should see change, such as the restored message for a reading without a time. | Flow 4; maker reflection | none yet |
| 2 | Skill step 4 | In the steps to try it, give the numbers the maker should see, such as Count 48. | Flow 4; maker reflection | none yet |
| 3 | Skill step 7 | Where the green tick appears, what to do when it is red, and what to tell the researcher. The agent filled this in from general knowledge. | Flow 7; maker reflection | none yet; also 2026-12-07 assignment 1, follow-ups 1 and 2 |
