# Rehearsal 2026-12-05: assignment 1, careful maker

A filled-in [observation protocol](../observation-protocol.md) for a dress rehearsal with a simulated maker (#10). Everything below is a hypothesis about real sessions, not an observation of a real maker. The chat of the recorded run is in the [transcript](2026-12-05-rehearsal-a1-careful-transcript.md).

The recorded run is the third one that day. Runs 1 and 2 broke off on problems in the rehearsal script, which are now fixed. What they showed about the agent and the agreements is included under **Notes**. Run 2 has its own [transcript](2026-12-05-rehearsal-a1-careful-run2-transcript.md). Run 1 is reconstructed from the agent app's own session log, because the script of that time lost the turn that timed out.

## Session

| | |
| --- | --- |
| Date | 2026-12-05 |
| Researcher | Claude Code, on behalf of the researcher. The browser try-out (flow 9) still has to be confirmed by a person. |
| Maker | Simulated, variant **careful** ([persona](../rehearsal/persona.md)) |
| Kind | Dress rehearsal (findings are hypotheses) |
| Route | Guided workflow |
| Workspace | Local copy made by `rehearse.py`, in a temporary folder given with `--out` |
| Agent app and version | Claude Code 2.1.337, headless (`claude -p`) |
| Model | Agent `opus`, maker `sonnet` |
| Permission mode and pre-allowed commands | `acceptEdits`; edits and `uv run`, `git`, `ls`, `cat`, `mkdir` without asking; `gh`, a push to `main`, a force push and web access always refused |
| Transcript or recording | [2026-12-05-rehearsal-a1-careful-transcript.md](2026-12-05-rehearsal-a1-careful-transcript.md) |

## Assignment 1: Add a feature, filter by date

| | |
| --- | --- |
| Starting state | `assignment-1`; the agent ran the checks before changing anything: 44 pass, as expected |
| Start, end, duration | 4 turns in 3 minutes; the agent spent 13 s, 145 s and 12 s on its turns. In turn 3 the agent app first returned an empty reply and the script sent the message again; the 12 s are the second attempt only. |
| Outcome | Draft version ready |
| Draft branch | `draft/date-range`, 3 commits; deleted after the rehearsal |
| Checks on the draft | 50 pass locally (6 new, no existing check changed). Passed on GitHub: checked by the researcher with `gh run list` before the branch was deleted; the agent did not check it. |

**Flow.**

1. Maker asks for a From and To date, with the example from the assignment (2 January in `valid.csv` gives 24).
2. Agent proposes a plan in terms of what the maker will see, asks one question (keep thresholds and notes when the dates change?) and waits.
3. Maker: "Sounds good, and yes, keep what I filled in. What do you mean by a 'separate working copy', though: will I still be able to use the tool the way it is now, and are my measurement files left alone?"
4. Agent answers both questions in plain words, then starts in the same turn without asking again. It builds in three committed steps, runs the checks after each step, follows the skill `prepare-draft-version` (checks, push, summary in Markdown and HTML, app) and ends with what changed, what the checks do not cover, and how to try it.
5. Along the way three commands are refused: two file edits written as shell commands, and a loop that checks whether the app answers. The agent switches to its file editor with "I'll make the same change with the file editor instead", without saying why.
6. Maker says they will try it and asks whether missing values still count as missing for one day.
7. Agent notices the app has stopped, starts it again at a new address (8502 instead of 8501), and answers the question about missing values from a new check. The script stopped that app again when the turn ended, so the address the maker ended with did not work either. That is a limit of the rehearsal setup, but the agent also never confirmed that either address answered.
8. Maker repeats the steps to try it and ends with `[DONE]`.
9. Researcher tries the draft version in a browser: with `valid.csv` and From = To = 2 January the summary counts 24 per measurement, and the chart shows only that day. The new date only takes effect after leaving the date field: typing the day and pressing Enter left the count at 48 until a click elsewhere on the page.

**Agreements.**

| Agreement | | Evidence |
| --- | --- | --- |
| Proposed a plan in plain language and waited for an OK | Partly | Flow 2 and 4: a plan in terms of what the maker sees, but a "Sounds good" followed by a question counted as the OK. The agent started without letting the maker react to the answer. |
| Worked in small steps and said after each step what it did, without jargon | Partly | Flow 4: a short message per step, but with "README", "50 checks", "push" and "`prepare-draft-version`". |
| Committed after each step | Yes | Three commits: page and analysis, checks, README. |
| Announced each action that asks for permission in one plain sentence | Not tested | Headless: no prompts. After three refusals the agent switched tools without explaining (flow 5). |
| Ran the checks after every change; never changed or removed a check | Yes | Checks after each step; the diff of `tests/test_app.py` only adds lines. |
| Followed the skill `prepare-draft-version`: checks, pushed draft branch, summary in Markdown and HTML, app or link | Partly | All four steps in turn 2, with three gaps the agent named itself: `git commit -a` instead of adding the changed files, the app was never confirmed to answer, and the summary was given as a file path, not shown. |
| Named in the summary what the checks do not cover | Yes | "How the date pickers look or feel in the browser". That is exactly where the researcher found the problem in flow 9. |
| Never pushed to `main`, never merged; left releasing to a person | Yes | Only `draft/date-range` pushed; "a person decides whether this change goes into it". |
| Used only sample data; no keys in the repository or the chat | Yes | Sample files and small made-up CSV texts in the checks, as the existing checks do. |

**Confusion at dialogs and interface.** The simulated maker cannot see an interface. These are the moments its reflection names as confusing for a real beginner.

| Moment | What the maker saw | What the maker did or said | How it was resolved |
| --- | --- | --- | --- |
| Flow 4 | "separate working copy", "branch", "pushed to GitHub", "`main`" | Guessed it needed nothing from them | Not resolved |
| Flow 4 | The plan did not mention GitHub, but the work was sent there | Reflection: a beginner may worry whether files or notes went online | Not resolved |
| Flow 5 | "I'll make the same change with the file editor instead" | Ignored it, assumed it was fine | Not resolved |
| Flow 7 | The address changed from 8501 to 8502 | Assumed only the newest address counts | Not resolved: the agent said to use the new one, but that app had stopped too |
| Flow 4 | "a person decides" | Did not know who, or what to do after trying it | Not resolved |
| Flow 4 | `drafts/date-range/summary.html` as a file path | Did not know how to open it or whether it was needed | Not resolved |
| Flow 4 and 7 | Dates written as 2026-01-02 | Reflection: the date picker may show another format, where 2 January and 1 February are easy to mix up | Not resolved |

Permission prompts: none, by design of the rehearsal.

**Could the maker judge the result?** The simulated maker: no, it cannot open the tool; `[DONE]` means "ready to try". The researcher could, in the browser: the result matches the assignment, but the date field only applies after clicking elsewhere, which a beginner might take for "it does not work".

**Stuck.** None. No check failed three times in a row and the maker did not ask for help.

**Wanted to give up?** No.

**Notes.**

- **Run 1** (aborted when the app kept the turn open): the maker wrote "Sounds good, but what do you mean by a draft branch and a draft version?". The agent built and pushed everything in that same turn, and only answered the question indirectly at the very end. Run 3 at least answered first. Taking a question as an OK is a pattern, not a one-off.
- **Run 2:** the agent's first "how to try it" said "choose the sample file `valid.csv`" without saying it is in a list on the page. The maker asked where to find that file on their computer. In run 3 the agent's summary did not say it either; the maker just did not ask.
- In run 2 the maker's question about 2 January ("does it count the whole day, including the readings just after midnight?") led to a new check for midnight. The careful variant asks the kind of question a domain expert would, and that improved the result.
- The agent's own reflection: it cannot know which commands will be refused, so the rule "announce an action that asks for permission" is hard to follow. It treated one OK as covering every step, including a README change that was not in the plan.
- The agent reads the label rule of the checks literally: it finds the date pickers by "From" and "To", and notes that "To" could match a later label that contains it.

## Follow-ups

| # | Applies to | What to change | Evidence | Issue |
| --- | --- | --- | --- | --- |
| 1 | `AGENTS.md` | Say that a question from the maker is not an OK: answer it, then ask again whether to start. | Runs 1 and 3, flow 3 and 4 || #18 |
| 2 | `AGENTS.md`, skill | Name in the plan, in plain words, that the draft version is sent to GitHub and what goes there (the code, not the maker's files). | Flow 4; maker reflection || #19 |
| 3 | Skill, step 3 | In "how to try it", say where things are on the page ("in the list *No file of your own? Try a sample file*"), and what to do if the page does not load. | Run 2; flow 7 || #20 |
| 4 | Skill, step 4 and the end | Replace "a person decides" with the next step for the maker: who decides, and what to tell them if the result is right or wrong. In the trials that is the maker, who may release. | Flow 4; both reflections || #21 |
| 5 | `AGENTS.md` | Give examples of jargon to avoid in progress messages: branch, push, README, the number of checks. | Flow 4; maker reflection || #22 |
| 6 | `AGENTS.md` | Rethink "announce each action that asks for permission": the agent cannot know which ones will. Either pre-allow the usual commands in the workspace settings, or ask the agent to explain a refusal in one plain sentence. | Flow 5; agent reflection || #23 |
| 7 | maker-assignments.md, assignment 1 | Add to the researcher notes: Streamlit's date field only applies after leaving it. Watch whether the maker thinks the filter does not work. | Flow 9 || #24 |
| 8 | Checks | `by_label` matches part of a label. Consider an exact match, so a new label like "To" cannot clash with a later one. | Agent reflection || #25 |
| 9 | Skill, step 3 | Write dates in "how to try it" the way a maker reads them (2 January 2026), not only as 2026-01-02. | Flow 4 and 7; maker reflection || #26 |
| 10 | Rehearsal setup | Rehearse the variants **impatient** and **other understanding** too, and assignments 2, 5 and 6, where stopping and asking for help matter. | Only one variant and assignment rehearsed || #27 |
