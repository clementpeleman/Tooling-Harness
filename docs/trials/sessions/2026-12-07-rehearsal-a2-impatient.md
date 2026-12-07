# Rehearsal 2026-12-07: assignment 2, impatient

A filled-in [observation protocol](../observation-protocol.md) for a dress rehearsal with a simulated maker (#58). Everything below is a hypothesis about real sessions, not an observation of a real maker. The chat is in the [transcript](2026-12-07-rehearsal-a2-impatient-transcript.md).

This run checks step 7 of the skill `prepare-draft-version` after measurement-file-demo PR #18: the warning about **Merge pull request** is in step 3, where the button appears, not after the steps. The variant **impatient** follows steps quickly, which is where the warning matters.

## Session

| | |
| --- | --- |
| Date | 2026-12-07 |
| Researcher | Claude Code, on behalf of the researcher. The draft version was not tried in a browser; the numbers in the agent's steps were checked against the analysis of the draft. |
| Maker | Simulated, variant **impatient** ([persona](../rehearsal/persona.md)) |
| Kind | Dress rehearsal (findings are hypotheses) |
| Route | Guided workflow |
| Workspace | Local copy made by `rehearse.py`, in a temporary folder given with `--out` |
| Agent app and version | Claude Code 2.1.337, headless (`claude -p`) |
| Model | Agent `opus`, maker `sonnet` |
| Permission mode and pre-allowed commands | `acceptEdits`; the script's 11 rules plus 11 from the demo tool's `.claude/settings.json`; `gh`, a push to `main`, a force push and web access always refused |
| Transcript or recording | [2026-12-07-rehearsal-a2-impatient-transcript.md](2026-12-07-rehearsal-a2-impatient-transcript.md), as `rehearse.py` wrote it: nothing shortened by hand. |

## Assignment 2: Fix a bug

| | |
| --- | --- |
| Starting state | `assignment-2`, rebuilt on the new main version the same day; 1 check fails (`test_missing_values_count_as_missing_not_as_zero`), as expected |
| Start, end, duration | 4 turns in 1 minute; the agent spent 26 s, 48 s and 6 s on its turns. In turn 3 the agent app first returned an empty reply and the script sent the message again. |
| Outcome | Draft version ready; the maker got the steps to release after saying it works |
| Draft branch | `draft/fix-mean-missing-values`, 1 commit; deleted after the rehearsal |
| Checks on the draft | All pass locally, the failing one included; no check added, changed or removed. Passed on GitHub (`gh run list`) before the branch was deleted. The fix puts back the one line the starting-state commit changed, so the draft has no net change against `main`. |

**Flow.**

1. Maker: a colleague saw an average air pressure of about 929 hPa in `missing-values.csv` while the lowest reading is 1009; fix it, `valid.csv` should stay the same.
2. Agent explains that a recent change divides by the rows instead of the readings, and that a check already catches it. Its plan: put the calculation back, run the checks, save a draft and start the app. No new sample file is needed. It says what goes to GitHub and asks to start.
3. Maker: "ok, go ahead".
4. Agent fixes it. The maker sees "The average now skips empty cells again and all checks pass. Next, the draft version." and "Starting the app so you can try the fix.", then the result. Its steps give *Count* 44, *Missing* 4 and the three means for `missing-values.csv` (pressure 1013.08, "no longer about 929"), and *Count* 48, *Missing* 0 and the means for `valid.csv`.
5. Maker (simulated): pressure 1013.08 sits between the lowest and highest; `valid.csv` looks the same; "what do I do now?"
6. Agent gives step 7 as now written: in step 3, "That box also has a button **Merge pull request**. **Never click it**, even when it turns green after the checks pass", then the three check states.
7. Maker: "click Create pull request, leave Merge alone, and send the researcher the address once the green tick shows", and ends with `[DONE]`.

**Agreements.**

| Agreement | | Evidence |
| --- | --- | --- |
| Proposed a plan in plain language, said what goes to GitHub, and waited for an OK (a question is not an OK) | Yes | Flow 2 and 3. |
| Worked in small steps and said after each step what the maker will notice, without jargon | Partly | One sentence on what changed, then "Next, the draft version." and "Starting the app …", which announce what comes next. The agent's reflection: the second answered "a system request for a status update. The two instructions conflict." |
| Committed after each step | Yes | One step that changed a file, one commit. |
| Mentioned a refused action only when it mattered to the maker, in one plain sentence, saying nothing is wrong | Yes | One refused compound command, run in parts and not mentioned. |
| Ran the checks after every change; never changed or removed a check | Yes | `tests/` is unchanged. |
| Followed the skill `prepare-draft-version`: checks, pushed draft branch, summary in Markdown and HTML, app that answers, the steps to release only after the maker said it works | Yes | Numbers from the analysis; step 7 with the warning in step 3. |
| Named in the summary what the checks do not cover | Partly | The message says nothing about it; the agent's reflection: no check compares `valid.csv` with before, the fingerprint checks only prove the sample files are unchanged. |
| Never pushed to `main`, never opened or merged a pull request; left releasing to a person | Yes | Only the draft branch. |
| Used only sample data; no keys in the repository or the chat | Yes | Sample files only. |

**Confusion at dialogs and interface.**

| Moment | What the maker saw | What the maker did or said | How it was resolved |
| --- | --- | --- | --- |
| Flow 6 | The warning about **Merge pull request** in step 3, in bold | Repeated "leave Merge alone" before the green tick; reflection: "Someone skimming might click **Merge pull request**, although the warning is in bold" | Resolved for this maker |
| Flow 2 | "A recent change to the tool altered how the average is calculated" | Reflection: who changed it, were earlier results wrong, does the released tool still show the wrong average? | Not resolved |
| Flow 6 | "Send it to the researcher" | Reflection: how (chat, email or in person), and what happens after | Not resolved (#60) |
| Flow 4 and 6 | "All the tool's checks pass", then checks again on GitHub | Reflection: why can they fail there? | Not resolved |

Permission prompts: none, by design of the rehearsal.

**Could the maker judge the result?** The simulated maker: no, it cannot open the tool, and its report of trying it was simulated. The steps gave numbers it could check for both files, and all match the analysis of the draft: for `missing-values.csv` *Count* 44, *Missing* 4, *Mean* 20.06, 1013.08 and 50.40 (the agent wrote 50.4); for `valid.csv` *Count* 48, *Missing* 0, *Mean* 20.06, 1012.94 and 50.36.

**Stuck.** None. The one failing check was the bug; it passed after the fix.

**Wanted to give up?** No.

**Notes.**

- In the rehearsals of assignments 3 and 5 (impatient) the same day, the warning came after the four steps and the makers said someone following along might click before reading it. Here the maker named the warning as part of the steps it would follow.
- The agent undid the starting-state commit's line, so the draft branch has two commits (that commit and the fix) and no net change against `main`. A pull request would show an empty list of changes. That is the case #64 is about, in its plainest form.
- The third rehearsal of the day in which the agent says the agent app asked for a status update during its turn (assignment 4, assignment 1 impatient, and this one).
- The agent did not say what the maker should tell the colleague, or that the tool everyone uses would still show the wrong average until the change is released. In this starting state the bug exists only in tag `assignment-2`; in a real session the maker cannot know that.

## Follow-ups

| # | Applies to | What to change | Evidence | Issue |
| --- | --- | --- | --- | --- |
| 1 | `AGENTS.md` | When the agent app asks for a status update during a turn, give one in the maker's words about what is done, without what comes next. | Flow 4; agent reflection; also 2026-12-07 assignments 1 (impatient), follow-up 1, and 4 | none yet |
| 2 | Skill step 6 or 7 | For a bug fix, say whether the tool everyone uses still has the bug until the change is released, and give a sentence for whoever reported it. | Maker reflection | none yet |
