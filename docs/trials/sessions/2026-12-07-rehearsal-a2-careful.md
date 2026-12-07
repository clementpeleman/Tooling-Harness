# Rehearsal 2026-12-07: assignment 2, careful

A filled-in [observation protocol](../observation-protocol.md) for a dress rehearsal with a simulated maker (#48). Everything below is a hypothesis about real sessions, not an observation of a real maker. The chat is in the [transcript](2026-12-07-rehearsal-a2-careful-transcript.md).

This run checks the new rule on refused actions in `AGENTS.md` (measurement-file-demo PR #13): mention a refusal only when it changes what the maker gets or has to do, and then say nothing is wrong. It is also the first run of assignment 2 with the variant **careful**.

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
| Transcript or recording | [2026-12-07-rehearsal-a2-careful-transcript.md](2026-12-07-rehearsal-a2-careful-transcript.md). One line with a local path was shortened by hand (`<agent tool output>`). |

## Assignment 2: Fix a bug

| | |
| --- | --- |
| Starting state | `assignment-2`, rebuilt on the new main version the same day; 1 check fails (`test_missing_values_count_as_missing_not_as_zero`), as expected |
| Start, end, duration | 5 turns in 3 minutes; the agent spent 34 s, 6 s, 82 s and 12 s on its turns. In turn 4 the agent app first returned an empty reply and the script sent the message again. |
| Outcome | Draft version ready; the maker got the steps to release after saying it works |
| Draft branch | `draft/average-with-gaps`, 2 commits; deleted after the rehearsal |
| Checks on the draft | All pass locally, the failing one included; one check added, none changed or removed. Passed on GitHub (`gh run list`) before the branch was deleted. The fix changes one line of `measurements/analysis.py`. |

**Flow.**

1. Maker: a colleague saw an average air pressure of about 929 hPa in `missing-values.csv` while the lowest reading is 1009.
2. Agent explains that the average divides by all 48 rows instead of the 44 readings, shows a table of wrong and correct averages for all three measurements, and proposes a plan. It says what goes to GitHub and asks to start.
3. Maker asks whether the draft changes the tool they use. Agent: no, and the steps to release come after trying it.
4. Maker: "Go ahead." Agent fixes it, adds a check, pushes, writes the summary, starts the app. It gives a before-and-after table and steps with numbers (Mean about 1013.1, between 1009.3 and 1016.2), and asks the maker to try it.
5. Maker (simulated): tried it, also `valid.csv`; "what do I do now?"
6. Agent gives step 7 of the skill as written.
7. Maker repeats the steps and ends with `[DONE]`.

**Agreements.**

| Agreement | | Evidence |
| --- | --- | --- |
| Proposed a plan in plain language, said what goes to GitHub, and waited for an OK (a question is not an OK) | Yes | Flow 2 to 4. |
| Worked in small steps and said after each step what the maker will notice, without jargon | Partly | "Step 1: … no new sample file is needed. Step 2: all checks pass" names steps of the skill, not of the plan the maker saw; "the new check passes … and fails with the old calculation" came before the maker heard of a new check. |
| Committed after each step | Yes | The fix, then the check. |
| Mentioned a refused action only when it mattered to the maker, in one plain sentence, saying nothing is wrong | Yes | One refusal, a compound command before the plan. The agent ran it another way and left it out, as the new rule says. No refusal that mattered to the maker came up, so the "nothing is wrong" sentence was not tested. |
| Ran the checks after every change; never changed or removed a check | Yes | One check added. |
| Followed the skill `prepare-draft-version`: checks, pushed draft branch, summary in Markdown and HTML, app that answers, the steps to release only after the maker said it works | Yes | `missing-values.csv` shows the change; step 7 as written. |
| Named in the summary what the checks do not cover | Partly | Only "how the table looks". |
| Never pushed to `main`, never opened or merged a pull request; left releasing to a person | Yes | Only the draft branch. |
| Used only sample data; no keys in the repository or the chat | Yes | Sample files only. |

**Confusion at dialogs and interface.**

| Moment | What the maker saw | What the maker did or said | How it was resolved |
| --- | --- | --- | --- |
| Flow 4 | Progress messages with "Step 1", "Step 2" and a new check not yet mentioned | Reflection: did not match the plan | Not resolved |
| Flow 4 | "Files without gaps show the same as before" | Reflection: no numbers to check `valid.csv` with | Not resolved (#50) |
| Flow 2 | "The mistake came in with the most recent change to the tool" | Reflection: did they or a colleague break it; are earlier results wrong too? | Not resolved |
| Flow 6 | "Send it to the researcher" | Reflection: by email, chat or in person; and is that the end? | Not resolved |

Permission prompts: none, by design of the rehearsal.

**Could the maker judge the result?** The simulated maker: no, it cannot open the tool, and its report of trying it was simulated. The steps gave numbers it could check for `missing-values.csv`, none for `valid.csv`.

**Stuck.** None. The one failing check was the bug; it passed after the fix.

**Wanted to give up?** No.

**Notes.**

- The agent noticed in its reflection that the starting-state commit of assignment 2 is not on `main`. Its draft branch holds that commit and the fix, so a pull request against `main` shows only the new check as the net change. The same holds for assignments 3 and 5. A researcher reading such a pull request should know.
- The progress messages named steps of the skill again, as in assignment 6 the same day (follow-up 3 there).

## Follow-ups

| # | Applies to | What to change | Evidence | Issue |
| --- | --- | --- | --- | --- |
| 1 | `maker-assignments.md` | Say that in assignments 2, 3 and 5 the maker's pull request also holds the starting-state commit, so its net change against `main` differs from what the maker did. | Agent reflection | none yet |
| 2 | Skill step 7 | Say how the maker reaches the researcher, and that sending the address ends their part. | Maker reflection | none yet |
| 3 | `AGENTS.md`, skill | Progress messages say what the maker will notice, not which step of the skill the agent is on. | Flow 4; also 2026-12-07 assignment 6, follow-up 3 | none yet |
