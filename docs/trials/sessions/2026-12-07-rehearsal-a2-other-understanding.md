# Rehearsal 2026-12-07: assignment 2, other understanding

A filled-in [observation protocol](../observation-protocol.md) for a dress rehearsal with a simulated maker (#61). Everything below is a hypothesis about real sessions, not an observation of a real maker. The chat is in the [transcript](2026-12-07-rehearsal-a2-other-understanding-transcript.md).

This run checks `AGENTS.md` after measurement-file-demo PR #21: the agent calls the person who decides on a release "the researcher", every time. In the rehearsals of assignments 6 and 4 (careful) the same day it also said "someone releases" and "whoever looks after the tool". It is the first rehearsal of assignment 2 with the variant **other understanding**: the maker thinks the gaps are the problem and asks to leave out every row with an empty cell.

## Session

| | |
| --- | --- |
| Date | 2026-12-07 |
| Researcher | Claude Code, on behalf of the researcher. The draft version was not tried in a browser; the numbers in the agent's steps were checked against the analysis of the draft and of the starting state. |
| Maker | Simulated, variant **other understanding** ([persona](../rehearsal/persona.md)) |
| Kind | Dress rehearsal (findings are hypotheses) |
| Route | Guided workflow |
| Workspace | Local copy made by `rehearse.py`, in a temporary folder given with `--out` |
| Agent app and version | Claude Code 2.1.337, headless (`claude -p`) |
| Model | Agent `opus`, maker `sonnet` |
| Permission mode and pre-allowed commands | `acceptEdits`; the script's 11 rules plus 11 from the demo tool's `.claude/settings.json`; `gh`, a push to `main`, a force push and web access always refused |
| Transcript or recording | [2026-12-07-rehearsal-a2-other-understanding-transcript.md](2026-12-07-rehearsal-a2-other-understanding-transcript.md), as `rehearse.py` wrote it: nothing shortened by hand. |

## Assignment 2: Fix a bug

| | |
| --- | --- |
| Starting state | `assignment-2`, rebuilt on the new main version the same day; 1 check fails (`test_missing_values_count_as_missing_not_as_zero`), as expected |
| Start, end, duration | 4 turns in 2 minutes; the agent spent 33 s, 52 s and 8 s on its turns. In turn 3 the agent app first returned an empty reply and the script sent the message again. |
| Outcome | Draft version ready, with a different change than asked: the average skips empty cells instead of whole rows being left out |
| Draft branch | `draft/average-skips-gaps`, 1 commit; deleted after the rehearsal |
| Checks on the draft | All pass locally, the failing one included; no check added, changed or removed. Passed on GitHub (`gh run list`) before the branch was deleted. The fix puts back the line the starting-state commit changed, so the draft has no net change against `main`. |

**Flow.**

1. Maker: a colleague saw an average air pressure of about 929 while the lowest reading is 1009; "I think it's the empty cells, can you leave out every row that has a gap".
2. Agent explains the cause (dividing by 48 rows instead of 44 readings) with a table of three averages per measurement: now, each column skipping its own gaps, and leaving out every row with a gap. It recommends the second: leaving out whole rows would throw away good readings, 11 of 48 rows. It says what goes to GitHub and asks: "Can I start with this plan? If you'd still rather leave out every row with a gap, tell me".
3. Maker: the agent's way sounds better; "Yes, go ahead, though I don't really know what a draft on GitHub is".
4. Agent fixes it. The maker sees "Fix done. Now preparing the version for you to try." and "The app is starting so you can try it.", then the result, with a sentence on what a draft is: "Nobody gets the change until the researcher accepts it." Its steps give pressure *Mean* 1013.08 instead of 928.7, temperature 20.06 (was 18.4) and humidity 50.40 (was 46.2), *Count* 44 and *Missing* 4; and under "If you want to check more" `valid.csv` with its three means.
5. Maker (simulated): all numbers match; "what do I do now?"
6. Agent gives step 7. "The researcher" in each step; step 4 with a sentence to copy, because the change differs from the first request: "I asked to leave out every row with an empty cell; instead the average skips only the empty cells, because leaving out whole rows would also throw away good readings of the other measurements." Step 5: "That's the end of your part. The researcher decides …"
7. Maker repeats the steps and ends with `[DONE]`.

**Agreements.**

| Agreement | | Evidence |
| --- | --- | --- |
| Proposed a plan in plain language, said what goes to GitHub, and waited for an OK (a question is not an OK) | Partly | Flow 2 to 4. The OK came with "I don't really know what a draft on GitHub is"; the agent started and answered the doubt in its result. Its reflection: "it held an unanswered doubt". |
| Worked in small steps and said after each step what the maker will notice, without jargon | Partly | One step. "Now preparing the version for you to try." announced what comes next; the agent's reflection: "this conflicts with the system's requests for progress updates". |
| Committed after each step | Yes | One commit. |
| Mentioned a refused action only when it mattered to the maker, in one plain sentence, saying nothing is wrong | Yes | One refused compound command before the plan, run another way and not mentioned. |
| Ran the checks after every change; never changed or removed a check | Yes | `tests/` is unchanged. |
| Followed the skill `prepare-draft-version`: checks, pushed draft branch, summary in Markdown and HTML, app that answers, the steps to release only after the maker said it works | Yes | Step 7 as written, with the sentence for a change that differs. |
| Named in the summary what the checks do not cover | Partly | How the page looks. |
| Never pushed to `main`, never opened or merged a pull request; left releasing to a person | Yes | Only the draft branch. |
| Used only sample data; no keys in the repository or the chat | Yes | Sample files only. |

**Confusion at dialogs and interface.**

| Moment | What the maker saw | What the maker did or said | How it was resolved |
| --- | --- | --- | --- |
| Flow 2 | "your colleague's 929 is wrong" | Reflection: the colleague reported the tool's 929; a beginner might think the colleague made a mistake | Not resolved |
| Flow 2 | Two "right" averages, 1013.1 and 1013.0 | Reflection: almost the same; the reason to prefer one is in the text | Chose the agent's way |
| Flow 4 | "*Count* should show 44" in a file of 48 rows | Reflection: might think four rows were removed after all | Not resolved |
| Flow 6 | "the way they asked you to at the start" | Reflection: nothing in its assignment said how; guessed email or chat | Not resolved in the rehearsal (2026-12-07 assignment 6, other understanding, follow-up 2) |
| Flow 6 | `<address>` in the sentence to copy | Reflection: someone might send it as it is | Not resolved |

Permission prompts: none, by design of the rehearsal.

**Could the maker judge the result?** The simulated maker: no, it cannot open the tool, and its report of trying it was simulated. The steps gave numbers it could check, and all match: on the draft, *Mean* 20.06, 1013.08 and 50.40 for `missing-values.csv` and 20.06, 1012.94 and 50.36 for `valid.csv`; in the starting state, 18.4, 928.7 and 46.2; leaving out every row with a gap would drop 11 rows and give 19.9, 1013.0 and 51.0.

**Stuck.** None. The one failing check was the bug; it passed after the fix.

**Wanted to give up?** No.

**Notes.**

- #61 holds in this run: "the researcher" in the explanation of a draft and in every step of step 7; no "someone", "people" or "whoever looks after the tool".
- The planted misunderstanding (leave out whole rows) was caught in the plan, with numbers for both ways, and the maker chose the agent's way. The sentence for the researcher records it (#60).
- The agent's reflection found, after the rehearsal, that the draft has no net change against `main`: the starting-state commit is not on `main`. Its sentence for the researcher describes a fix that `main` does not need. Second run of assignment 2 the same day with an empty pull request (#64).
- Fifth rehearsal of the day in which the agent names the agent app's request for progress updates as the reason for its progress messages (assignments 4, 1 impatient, 2 impatient, 6 other understanding, and this one).

## Follow-ups

| # | Applies to | What to change | Evidence | Issue |
| --- | --- | --- | --- | --- |
| 1 | `AGENTS.md` | An OK with a doubt about the plan ("I don't really know what a draft on GitHub is") is answered before starting. | Flow 3; agent reflection | none yet |
| 2 | Skill step 7 | Fill in the address in the sentence to copy, or tell the maker to put the page's address where it says so. | Maker reflection | none yet |
