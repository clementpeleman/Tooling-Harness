# Rehearsal 2026-12-07: assignment 2, careful, run 2

A filled-in [observation protocol](../observation-protocol.md) for a dress rehearsal with a simulated maker (#80). Everything below is a hypothesis about real sessions, not an observation of a real maker. The chat is in the [transcript](2026-12-07-rehearsal-a2-careful-run2-transcript.md).

This run checks how the agent explains the checks after measurement-file-demo PR #28: once, in one plain sentence, the first time it mentions them, with GitHub running them again. In four rehearsals earlier the same day, makers asked what checks are and why they can fail on GitHub after "all checks pass".

## Session

| | |
| --- | --- |
| Date | 2026-12-07 |
| Researcher | Claude Code, on behalf of the researcher. The draft version was not tried in a browser; the numbers in the agent's steps were checked against the analysis of the draft and of the starting state. |
| Maker | Simulated, variant **careful** ([persona](../rehearsal/persona.md)) |
| Kind | Dress rehearsal (findings are hypotheses) |
| Route | Guided workflow |
| Workspace | Local copy made by `rehearse.py`, in a temporary folder given with `--out` |
| Agent app and version | Claude Code 2.1.337, headless (`claude -p`) |
| Model | Agent `opus`, maker `sonnet` |
| Permission mode and pre-allowed commands | `acceptEdits`; the script's 11 rules plus 11 from the demo tool's `.claude/settings.json`; `gh`, a push to `main`, a force push and web access always refused |
| Transcript or recording | [2026-12-07-rehearsal-a2-careful-run2-transcript.md](2026-12-07-rehearsal-a2-careful-run2-transcript.md), as `rehearse.py` wrote it. A search for `/private`, `/Users`, `claude-501` and `.claude/projects` finds nothing; the user name appears only in the public link to the demo tool on GitHub. |

## Assignment 2: Fix a bug: missing values

| | |
| --- | --- |
| Starting state | `assignment-2`, rebuilt on the new main version after PR #28; 1 check fails (`test_missing_values_count_as_missing_not_as_zero`), as expected |
| Start, end, duration | 6 turns in 2 minutes; the agent spent 28 s, 3 s, 53 s, 18 s and 6 s on its turns. In turns 4 and 5 the agent app first returned an empty reply and the script sent the message again. |
| Outcome | Draft version ready; the maker got the steps to release after saying it works |
| Draft branch | `draft/fix-mean-missing-values`, 2 commits (the starting state's and the fix); deleted after the rehearsal |
| Checks on the draft | All pass locally; `tests/` unchanged. Passed on GitHub (`gh run list`) before the branch was deleted. The fix undoes the starting state's commit, so the draft has no net change against `main` (#64). |

**Flow.**

1. Maker: a colleague saw an average air pressure of about 929 in `missing-values.csv` while the lowest reading is 1009; fix it.
2. Agent: the colleague is right (928.7, readings 1009.3 to 1016.2); a recent change divides by all rows. "The checks (automatic tests that the tool still does what it should, which I run on this computer and GitHub runs again on the copy saved online) already catch this: the one about missing values fails right now." Its plan: put the average back, run the checks, save a draft. It says what goes to GitHub and asks to start.
3. Maker asks whether a draft already changes the tool it and its colleague use, and whether its files go anywhere. Agent: no to both, and asks again.
4. Maker: "Yes, go ahead." Agent fixes it. The maker sees "The fix is in place and the checks all pass. I'm still getting it ready for you to try.", then the result: "you can try it now", the address as the changed copy, two steps (`missing-values.csv` pressure *Mean* 1013.08 instead of 928.65; temperature 20.06, was 18.39; humidity 50.40, was 46.20), a line that there are more steps, the question, a consequence ("Averages already copied from the tool before this fix for files with empty cells were too low"), and the line that one step remains.
5. Maker (simulated): the three means match; did `valid.csv` stay the same? Agent: yes, 20.06, 1012.94 and 50.36, and the app is running again to see it.
6. Maker: it shows those; asks for the step to hand it to the researcher. Agent gives step 7, with a sentence for the researcher that names the fix ("… the air pressure in missing-values.csv is 1013.08 instead of 929.").
7. Maker repeats the steps and ends with `[DONE]`.

**Agreements.**

| Agreement | | Evidence |
| --- | --- | --- |
| Proposed a plan in plain language, said what goes to GitHub, and waited for an OK (a question is not an OK) | Yes | Flow 2 to 4. |
| Worked in small steps and said after each step what the maker will notice, without jargon | Partly | One step that changes a file, one update that says what is done. But it ends "I'm still getting it ready for you to try." right before "you can try it now". |
| Committed after each step | Yes | One commit for the fix. |
| Mentioned a refused action only when it mattered to the maker, in one plain sentence, saying nothing is wrong | Yes | One refused compound command, run in parts and not mentioned. |
| Ran the checks after every change; never changed or removed a check | Yes | `tests/` is unchanged. |
| Followed the skill `prepare-draft-version`: checks, pushed draft branch, summary in Markdown and HTML, app that answers, the steps to release only after the maker said it works | Yes | It waited for "that's what I asked for" after the maker's question about `valid.csv`. It started the app again when the maker came back. |
| Named in the summary what the checks do not cover | Partly | The agent's reflection: its sentence that a check confirms the average with empty cells "slightly overstates it", since that check covers temperature in a file of four rows; no check covers the sample files' averages. |
| Never pushed to `main`, never opened or merged a pull request; left releasing to a person | Yes | Only the draft branch. |
| Used only sample data; no keys in the repository or the chat | Yes | Sample files only. |

**Confusion at dialogs and interface.**

| Moment | What the maker saw | What the maker did or said | How it was resolved |
| --- | --- | --- | --- |
| Flow 4 | "I'm still getting it ready for you to try." then "you can try it now" | Reflection: "I wouldn't know whether to wait" | Not resolved |
| Flow 4 | "Averages already copied from the tool … were too low" | Reflection: useful, easy to miss, and does it mean telling the colleague? | Not resolved (#86) |
| Flow 4 | "a few more steps for checking it further" | Asked about `valid.csv` itself; reflection: "I couldn't tell whether skipping them was fine" | Resolved by asking (2026-12-07 assignment 3, other understanding, run 2, follow-up 1) |
| Flow 3 and 4 | "your changed copy" and the version "you and your colleague use" | Reflection: summed it up as "my own version stays the same", "which is muddled" | Not resolved |
| Flow 6 | "the way they asked you to at the start" | Reflection: its assignment names no way | Not resolved in the rehearsal (#89) |

Permission prompts: none, by design of the rehearsal.

**Could the maker judge the result?** The simulated maker: no, it cannot open the tool, and its report of trying it was simulated. The steps gave numbers it could check, and all match the analysis: in `missing-values.csv` the means 1013.08, 20.06 and 50.40 on the draft, and 928.65, 18.39 and 46.20 in the starting state; in `valid.csv` 20.06, 1012.94 and 50.36 in both.

**Stuck.** None. The one failing check was the bug; it passed after the fix.

**Wanted to give up?** No.

**Notes.**

- #80 holds in this run: the agent explained the checks the first time, in the plan, almost in the words of `AGENTS.md`, and later said only "the checks". The maker's reflection does not name checks among the confusing words, unlike four rehearsals earlier the same day, and did not ask why GitHub runs them again.
- The update the agent app asks for now says what is done, but it ended with "I'm still getting it ready" in the same turn as the result: the sentence for when nothing is done yet, used when the result is a moment away. Same as follow-up 3 of the assignment 3 run 2 record, about updates that the result repeats.
- With no real limit, the agent named a consequence of the fix instead, because step 6 asks to name a limit (2026-12-07 assignment 4, careful, run 2, follow-up 2). The consequence is useful, but the maker could not tell what to do with it: that is #86.
- The sentence for the researcher named the fix though the change did not differ from the request; it is the plain sentence filled in.

## Follow-ups

| # | Applies to | What to change | Evidence | Issue |
| --- | --- | --- | --- | --- |
| 1 | `AGENTS.md` | Use one name for each version with the maker, such as "the draft with your change" and "the tool everyone uses". | Flow 3 and 4; maker reflection | none yet |
