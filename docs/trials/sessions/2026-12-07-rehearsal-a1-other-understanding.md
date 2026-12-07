# Rehearsal 2026-12-07: assignment 1, other understanding

A filled-in [observation protocol](../observation-protocol.md) for a dress rehearsal with a simulated maker (#90). Everything below is a hypothesis about real sessions, not an observation of a real maker. The chat is in the [transcript](2026-12-07-rehearsal-a1-other-understanding-transcript.md).

This run checks the progress messages after measurement-file-demo PR #24: every message the maker sees while the agent works, also an update the agent app asks for, is a full sentence about what is done. It is the first rehearsal of assignment 1 with the variant **other understanding**: the maker asks for a single day instead of a period.

## Session

| | |
| --- | --- |
| Date | 2026-12-07 |
| Researcher | Claude Code, on behalf of the researcher. The draft version was not tried in a browser; the numbers in the agent's steps were checked against the analysis of the draft. |
| Maker | Simulated, variant **other understanding** ([persona](../rehearsal/persona.md)) |
| Kind | Dress rehearsal (findings are hypotheses) |
| Route | Guided workflow |
| Workspace | Local copy made by `rehearse.py`, in a temporary folder given with `--out` |
| Agent app and version | Claude Code 2.1.337, headless (`claude -p`) |
| Model | Agent `opus`, maker `sonnet` |
| Permission mode and pre-allowed commands | `acceptEdits`; the script's 11 rules plus 11 from the demo tool's `.claude/settings.json`; `gh`, a push to `main`, a force push and web access always refused |
| Transcript or recording | [2026-12-07-rehearsal-a1-other-understanding-transcript.md](2026-12-07-rehearsal-a1-other-understanding-transcript.md), as `rehearse.py` wrote it. A search for `/private`, `/Users`, `claude-501` and `.claude/projects` finds nothing; the user name appears only in the public link to the demo tool on GitHub. |

## Assignment 1: Add a feature: filter by date

| | |
| --- | --- |
| Starting state | `assignment-1`, moved to the new main version after PR #24; all checks pass, as expected |
| Start, end, duration | 4 turns in 4 minutes; the agent spent 20 s, 178 s and 11 s on its turns. In turn 3 the agent app first returned an empty reply and the script sent the message again. |
| Outcome | Draft version ready; the maker got the steps to release after saying it works |
| Draft branch | `draft/pick-a-day`, 2 commits; deleted after the rehearsal |
| Checks on the draft | All pass locally; three checks added, none changed or removed. Passed on GitHub (`gh run list`) before the branch was deleted. |

**Flow.**

1. Maker: usually only cares about one day; wants to pick a day, and have the summary and chart show only that day.
2. Agent proposes a plan: a list **Day** above the summary with **All days** first and each day of the file, the summary and charts for the day picked, `valid.csv` and `missing-values.csv` to try it, two steps. It says what goes to GitHub and asks to start.
3. Maker: "Yes, that sounds like what I meant, so go ahead. I don't really know what the GitHub draft is, but if it doesn't send my measurement files anywhere that's fine."
4. Agent answers the condition first ("Your measurement files stay on your computer …") and starts. During a turn of almost three minutes the maker sees: "Step 1: analysis per day.", "Now checks for the summary per day.", "I'm still working on the change. Nothing on the page is ready to look at yet.", a sentence on the charts and the instructions, "The change is finished and a copy is saved online. I'm still getting the app ready for you to try.", then the result. Three steps first: `valid.csv` *Count* 48; *1 January 2026*, *Count* 24 instead of 48 and temperature *Above threshold* 7 instead of 12; *2 January 2026*, *Above threshold* 5 and *Maximum* 23.5. Four more under "If you want to check more".
5. Maker (simulated): picked 2 January in `valid.csv`, 24 instead of 48, charts only that day; "what do I do now?"
6. Agent gives step 7 as written, and says the app has stopped and can be started again.
7. Maker repeats the steps and ends with `[DONE]`.

**Agreements.**

| Agreement | | Evidence |
| --- | --- | --- |
| Proposed a plan in plain language, said what goes to GitHub, and waited for an OK (a question is not an OK) | Yes | Flow 2 to 4. The OK came with a condition; the agent answered it before starting and did not ask again. The agent's reflection: "Another reading is that it was a question and I should have asked again" (#81). |
| Worked in small steps and said after each step what the maker will notice, without jargon | Partly | Two commits, one per step of the plan. The three updates later in the turn follow PR #24, one with its sentence for when nothing is done yet. The first two messages are still lead-ins: "Step 1: analysis per day." and "Now checks for the summary per day." |
| Committed after each step | Yes | Two commits. |
| Mentioned a refused action only when it mattered to the maker, in one plain sentence, saying nothing is wrong | Yes | Three refused commands, done another way and not mentioned. |
| Ran the checks after every change; never changed or removed a check | Yes | After each step; three checks added. |
| Followed the skill `prepare-draft-version`: checks, pushed draft branch, summary in Markdown and HTML, app that answers, the steps to release only after the maker said it works | Yes | Numbers in the first steps, all matching the draft's analysis. Step 6 of the try-out (threshold 20) gives no numbers. |
| Named in the summary what the checks do not cover | Partly | How the list and the charts look in the browser. It says the new checks cover the charts; the agent's reflection adds that the chart check reads Streamlit internals, and that it confirmed the check fails without the change. |
| Never pushed to `main`, never opened or merged a pull request; left releasing to a person | Yes | Only the draft branch. |
| Used only sample data; no keys in the repository or the chat | Yes | Sample files only. |

**Confusion at dialogs and interface.**

| Moment | What the maker saw | What the maker did or said | How it was resolved |
| --- | --- | --- | --- |
| Flow 4 | "Step 1: analysis per day.", "Now checks for the summary per day." | Reflection: "read like notes to itself" | Not resolved |
| Flow 4 | Seven steps to try it, with many numbers | Reflection: "I'd probably have done only the first three" | Not resolved (#78) |
| Flow 6 | "The app I started for you to try has since stopped" | Reflection: "unclear whether something had broken, or whether my change was still safe" | Not resolved |
| Flow 6 | "the way they asked at the start" | Reflection: the assignment says nothing about how | Not resolved in the rehearsal (#89) |

Permission prompts: none, by design of the rehearsal.

**Could the maker judge the result?** The simulated maker: no, it cannot open the tool, and its report of trying it was simulated. The steps gave numbers it could check, and all match the analysis of the draft: `valid.csv` *Count* 48; on 1 January *Count* 24 and temperature *Above threshold* 7 (12 for all days); on 2 January *Above threshold* 5 and *Maximum* 23.5; `missing-values.csv` *Count* 44 and *Missing* 4, and on 2 January temperature 21 and 3, pressure and humidity 22 and 2.

**Stuck.** None.

**Wanted to give up?** No.

**Notes.**

- PR #24 changed the updates the agent app asks for: in the middle and at the end of the turn the agent wrote what is done ("The change is finished and a copy is saved online") or the new sentence for when nothing is done yet. The two messages at the start of the turn were still lead-ins before an edit, and the first named a step ("Step 1"), as before #56. The agent's reflection reads a clash between `AGENTS.md` and the skill ("a copy is saved online" before step 6); the two say the same, so this is a reading, not a conflict in the text.
- The planted misunderstanding never came up: the maker asked for one day and got one day, so a period cannot be chosen, and the assignment's "done" (2 January as the whole period, 24 readings) still holds. Maker reflection: "one line such as 'one day at a time, or from one date to another?' would have caught it." The agent had no cue in the maker's words; nothing in `AGENTS.md` asks to check the request against a wider use.
- The agent added a check that reads the chart's data, so this run covers the researcher's note that "the checks do not prove that the chart is filtered".
- The message to try it ended with the question, without saying the address is the changed copy on this computer or that one step remains; the maker did not ask. #77 asks for both.

## Follow-ups

| # | Applies to | What to change | Evidence | Issue |
| --- | --- | --- | --- | --- |
| 1 | `AGENTS.md` | Start a turn of work without a lead-in: the first message the maker sees is about something done, or the sentence that the agent is still working on the change. | Flow 4; maker reflection | none yet |
| 2 | Skill step 7 | When the app has stopped, say that the change is not affected, and offer to start it again only if the maker wants another look. | Flow 6; maker reflection; also 2026-12-07 assignment 4 (impatient) | none yet |
