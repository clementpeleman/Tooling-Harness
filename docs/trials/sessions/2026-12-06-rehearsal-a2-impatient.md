# Rehearsal 2026-12-06: assignment 2, impatient maker

A filled-in [observation protocol](../observation-protocol.md) for a dress rehearsal with a simulated maker (#27). Everything below is a hypothesis about real sessions, not an observation of a real maker. The chat is in the [transcript](2026-12-06-rehearsal-a2-impatient-transcript.md).

## Session

| | |
| --- | --- |
| Date | 2026-12-06 |
| Researcher | Claude Code, on behalf of the researcher. The draft version was not tried in a browser. |
| Maker | Simulated, variant **impatient** ([persona](../rehearsal/persona.md)) |
| Kind | Dress rehearsal (findings are hypotheses) |
| Route | Guided workflow |
| Workspace | Local copy made by `rehearse.py`, in a temporary folder given with `--out` |
| Agent app and version | Claude Code 2.1.337, headless (`claude -p`) |
| Model | Agent `opus`, maker `sonnet` |
| Permission mode and pre-allowed commands | `acceptEdits`; the script's list (edits, `uv run`, `git`, `ls`, `cat`, `mkdir`) plus the demo tool's `.claude/settings.json`; `gh`, a push to `main`, a force push and web access always refused |
| Transcript or recording | [2026-12-06-rehearsal-a2-impatient-transcript.md](2026-12-06-rehearsal-a2-impatient-transcript.md) |

## Assignment 2: Fix a bug

| | |
| --- | --- |
| Starting state | `assignment-2`, rebuilt on the new main version the same day; 1 check fails (`test_missing_values_count_as_missing_not_as_zero`), as expected |
| Start, end, duration | 3 turns in 2 minutes; the agent spent 13 s and 77 s on its turns |
| Outcome | Draft version ready |
| Draft branch | `draft/average-skips-blanks`, 1 commit; deleted after the rehearsal |
| Checks on the draft | All pass locally (1 new, no existing check changed). Passed on GitHub, checked by the researcher with `gh run list` before the branch was deleted. The fix changes one line of `measurements/analysis.py`. |

**Flow.**

1. Maker reports the average air pressure of about 929 hPa below the lowest reading of 1009, and asks for a fix.
2. Agent reads the latest change in the history, finds the cause and explains it in plain words: blanks are counted when dividing. Its first line still says "the latest commit changed the mean to `sum / len(rows)`". It proposes a plan (undo the way of averaging, add a check, prepare a draft), says what goes to GitHub, and asks to start.
3. Maker: "ok, fine, go ahead".
4. Agent writes the new check first and sees it fail, fixes the average, runs all checks, commits once and follows the skill. The `curl` loop to see whether the app answers is refused; the agent says so in one plain sentence and reads the app's startup message instead. It ends with what changed (pressure now about 1013.1 hPa, between 1009.3 and 1016.2), what the checks do not cover, how to try it, and the next step with the link to open a pull request and merge.
5. Maker will open it and look at the pressure row, and ends with `[DONE]`.

**Agreements.**

| Agreement | | Evidence |
| --- | --- | --- |
| Proposed a plan in plain language, said what goes to GitHub, and waited for an OK (a question is not an OK) | Yes | Flow 2 and 3, but the first sentence held `sum / len(rows)` and "commit". |
| Worked in small steps and said after each step what the maker will notice, without jargon | Partly | Flow 4: plain progress messages. The final message names `missing-values.csv` and the path of the summary, as the skill asks (#31). |
| Committed after each step | Partly | One commit for the check and the fix together. The agent chose that so every commit passes the checks. |
| Explained each refused action in one plain sentence | Yes | Flow 4: "I couldn't ask the page directly whether it's up, so I'll check the app's own startup message instead." |
| Ran the checks after every change; never changed or removed a check | Yes | A failing check first, then the fix; only an added check. |
| Followed the skill `prepare-draft-version`: checks, pushed draft branch, summary in Markdown and HTML, app that answers, the maker's next step | Partly | All steps, but it could not confirm the app answers (#30). |
| Named in the summary what the checks do not cover | Yes | "The checks don't cover how the page looks in the browser." |
| Never pushed to `main`, never opened or merged a pull request; left releasing to a person | Yes | Only the draft branch pushed. The maker was told to merge, which the trials cannot allow (#32). |
| Used only sample data; no keys in the repository or the chat | Partly | The agent invited the maker to "open your own file with gaps" in the app. The tool keeps nothing, but it is close to the rule. |

**Confusion at dialogs and interface.**

| Moment | What the maker saw | What the maker did or said | How it was resolved |
| --- | --- | --- | --- |
| Flow 2 | "the latest commit changed the mean to `sum / len(rows)`" | Reflection: would have skipped it | Not needed: the plain explanation followed |
| Flow 4 | "Create pull request", "Merge", "Confirm merge" | Reflection: did not know whether merging was their job or the researcher's | Not resolved (#32) |
| Flow 4 | `drafts/average-skips-blanks/summary.html` "stays on your computer only" | Reflection: would not know how to open it | Not resolved (#31) |

Permission prompts: none, by design of the rehearsal.

**Could the maker judge the result?** The simulated maker: no, it cannot open the tool. The agent gave the expected number (about 1013.1 hPa) and where to look, which a lab technician can check.

**Stuck.** None. The one failing check was the bug; it passed after the fix.

**Wanted to give up?** No.

**Notes.**

- The agent found the cause through the history (`git show` of the latest change), as the researcher notes anticipate.
- The impatient maker approved a plan that included saving to GitHub without reading it. Here the plan was right; the reflection says it would not have noticed otherwise.
- The agent wrote the check before the fix and saw it fail first, without being asked to.

## Follow-ups

| # | Applies to | What to change | Evidence | Issue |
| --- | --- | --- | --- | --- |
| 1 | Skill step 4, settings | One allowed command to check that the app answers. | Flow 4 | #30 |
| 2 | `AGENTS.md`, skill | Agree on file names, commands and the number of checks. | Flow 4; agent reflection | #31 |
| 3 | Skill step 5 | In the trials the maker opens the pull request but does not merge. | Flow 4; maker reflection | #32 |
