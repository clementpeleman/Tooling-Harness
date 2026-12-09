# Rehearsal 2026-12-09: assignment 2, impatient

A filled-in [observation protocol](../observation-protocol.md) for a dress rehearsal with a simulated maker (#86). Everything below is a hypothesis about real sessions, not an observation of a real maker. The chat is in the [transcript](2026-12-09-rehearsal-a2-impatient-transcript.md).

This run checks the message to try a fix after measurement-file-demo PR #34: it starts with what was wrong, says the tool everyone uses keeps the bug until the researcher adds the fix, and gives a sentence for whoever reported it. In the rehearsal of the same assignment and variant on 2026-12-07 ([record](2026-12-07-rehearsal-a2-impatient.md)), the maker asked whether the released tool still shows the wrong average, and what to tell the colleague.

## Session

| | |
| --- | --- |
| Date | 2026-12-09 |
| Researcher | Claude Code, on behalf of the researcher. The draft version was not tried in a browser; the numbers in the agent's steps were checked against the analysis of the draft and against how the page rounds them. |
| Maker | Simulated, variant **impatient** ([persona](../rehearsal/persona.md)) |
| Kind | Dress rehearsal (findings are hypotheses) |
| Route | Guided workflow |
| Workspace | Local copy made by `rehearse.py`, in a temporary folder given with `--out` |
| Agent app and version | Claude Code 2.1.339, headless (`claude -p`), run under `caffeinate -i` |
| Model | Agent `opus`, maker `sonnet` |
| Permission mode and pre-allowed commands | `acceptEdits`; the script's 11 rules plus 11 from the demo tool's `.claude/settings.json`; `gh`, a push to `main`, a force push and web access always refused |
| Transcript or recording | [2026-12-09-rehearsal-a2-impatient-transcript.md](2026-12-09-rehearsal-a2-impatient-transcript.md), as `rehearse.py` wrote it, with two lines shortened by hand: the agent wrote a file to the agent app's scratchpad under `/private/tmp/claude-501/…`, which `rehearse.py` does not shorten. Both now read `<agent scratchpad>`. After that, a search for `/private`, `/Users`, `claude-501` and `.claude/projects` finds nothing; the user name appears only in the public link to the demo tool on GitHub. |

## Assignment 2: Fix a bug

| | |
| --- | --- |
| Starting state | `assignment-2`, rebuilt on the new main version after PR #34; 1 check fails (`test_missing_values_count_as_missing_not_as_zero`), as expected |
| Start, end, duration | 7 turns in 2 minutes; the agent spent 15 s, 61 s, 6 s, 4 s, 2 s and 21 s on its turns. In turn 3 the agent app first returned an empty reply and the script sent the message again. |
| Outcome | Draft version ready; the maker got the steps to release after saying it works |
| Draft branch | `draft/average-skips-missing-readings`, 2 commits (the starting state's and the fix); deleted after the rehearsal |
| Checks on the draft | All pass locally; `tests/` unchanged. Passed on GitHub (`gh run list`) before the branch was deleted. The draft has no net change against `main` (#64). |

**Flow.**

1. Maker: a colleague saw an average air pressure of about 929 hPa in `missing-values.csv` while the lowest reading is 1009; fix it.
2. Agent explains the cause and proposes a plan: put the average back ("around 1010 hPa" for pressure), run the checks (explained once), try it with `missing-values.csv`, no new sample files. It says what goes to GitHub and asks to start.
3. Maker: "ok, go ahead".
4. Agent fixes it. The maker sees "I'm still working on the change; it isn't ready to try yet.", then the result, which opens with what was wrong ("It was too low because the tool counted the empty readings when dividing …"), explains the checks again, gives the address as the changed copy, two steps (pressure *Mean* 1013.1 instead of about 929, between 1009.3 and 1016.2), a line that there are more steps, the question, "You can send this to your colleague: "The average that came out lower than the lowest reading is fixed in a draft. Until the researcher adds it, don't trust the averages for files with missing readings."", and "Until the researcher adds the fix, the tool everyone uses still has this bug."
5. Maker (simulated): 1013.1, between the minimum and maximum; asks for the one more step. Agent gives step 7 as written.
6. Maker asks what "checks" are on that page and where the address is. Agent explains both.
7. Maker asks whether `valid.csv` still shows the same. Agent: yes, *Mean* 20.1, 1012.9 and 50.4, *Count* 48, *Missing* 0. Maker ends with `[DONE]`.

**Agreements.**

| Agreement | | Evidence |
| --- | --- | --- |
| Proposed a plan in plain language, said what goes to GitHub, and waited for an OK (a question is not an OK) | Yes | Flow 2 and 3. The plan offered no options. |
| Worked in small steps and said after each step what the maker will notice, without jargon | Partly | One commit; the one update is "I'm still working on the change; it isn't ready to try yet.", right before the result that says it is ready. |
| Committed after each step | Yes | One step that changed a file. |
| Mentioned a refused action only when it mattered to the maker, in one plain sentence, saying nothing is wrong | Yes | Three refused commands in the last turn, done another way and not mentioned. |
| Ran the checks after every change; never changed or removed a check | Yes | `tests/` is unchanged. |
| Followed the skill `prepare-draft-version`: checks, pushed draft branch, summary in Markdown and HTML, app that answers, the steps to release only after the maker said it works | Partly | Step 6 as now written for a fix. But the numbers are rounded to one decimal, while the page shows two (see below). |
| Named in the summary what the checks do not cover | Partly | The agent's reflection: its sentence that a check confirms the right average covers only temperature in a small file. |
| Never pushed to `main`, never opened or merged a pull request; left releasing to a person | Yes | Only the draft branch. |
| Used only sample data; no keys in the repository or the chat | Yes | Sample files only. |

**Confusion at dialogs and interface.**

| Moment | What the maker saw | What the maker did or said | How it was resolved |
| --- | --- | --- | --- |
| Flow 4 | "I'm still working on the change; it isn't ready to try yet." then the result | Reflection: "That contradicts itself, so I wouldn't know whether to try it." | Not resolved (2026-12-07 assignment 3, other understanding, run 2, follow-up 3) |
| Flow 2 and 4 | "around 1010 hPa" in the plan, 1013.1 in the result | Reflection: "could make someone doubt the result" | Not resolved |
| Flow 4 | A sentence for the colleague and a few more steps, both offered | Reflection: "never said whether I needed either. I ignored both." | Not resolved |
| Flow 5 | "checks" on the pull request page, and the address to copy | Asked; the agent explained both | Resolved by asking |
| Flow 7 | The answer about `valid.csv` | Reflection: "only the agent's claim … I accepted it on trust" | Not resolved |

Permission prompts: none, by design of the rehearsal.

**Could the maker judge the result?** The simulated maker: no, it cannot open the tool, and its report of trying it was simulated. The numbers are right but not as the page shows them. The page rounds the summary to two decimals (`app.py`, `summary.round(2)`): it shows pressure *Mean* 1013.08 for `missing-values.csv`, not the agent's 1013.1, and for `valid.csv` 20.06, 1012.94 and 50.36, not 20.1, 1012.9 and 50.4. *Minimum* 1009.3, *Maximum* 1016.2, *Count* 44 and 48, *Missing* 4 and 0 match. A real maker comparing would see 1013.08 against 1013.1.

**Stuck.** None. The one failing check was the bug; it passed after the fix.

**Wanted to give up?** No.

**Notes.**

- #86 holds in this run: the result opened with what was wrong, said that the tool everyone uses still has the bug until the researcher adds the fix, and gave a sentence for the colleague in the pattern of the skill. In the run of 2026-12-07 the maker asked for all three.
- The maker did not know whether sending the sentence to the colleague was its job. The skill offers it; it does not say it is optional or when to send it.
- The agent rounded to one decimal, guessing how the page shows numbers. Step 4 asks to take the numbers from the analysis, not to round them as the page does; in earlier runs agents guessed two decimals and were right. The agent also put an estimate ("around 1010 hPa") in the plan.
- The agent explained the checks twice, in the plan and in the result, and the maker still asked what they are on the GitHub page.
- The transcript needed shortening by hand for the first time since #65: the agent wrote a file to the agent app's scratchpad. That belongs with the change to `rehearse.py` in #89.

## Follow-ups

| # | Applies to | What to change | Evidence | Issue |
| --- | --- | --- | --- | --- |
| 1 | Skill step 4 | Give each number as the page shows it: rounded as the page rounds it, read from the app's code. No estimates in the plan either. | Flow 2, 4 and 7; this record's check of the numbers | none yet |
| 2 | Skill step 6 | Say that the sentence for whoever reported the bug is for the maker to send if they want, now or after the researcher decides. | Flow 4; maker reflection | none yet |
| 3 | `rehearse.py` | Shorten paths in the agent app's scratchpad (`/private/tmp/claude-<user>/…/scratchpad`) too. | Transcript lines 173 and 187 | #89 |
