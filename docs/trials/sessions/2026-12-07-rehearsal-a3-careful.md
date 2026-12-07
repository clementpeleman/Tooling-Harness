# Rehearsal 2026-12-07: assignment 3, careful

A filled-in [observation protocol](../observation-protocol.md) for a dress rehearsal with a simulated maker (#50). Everything below is a hypothesis about real sessions, not an observation of a real maker. The chat is in the [transcript](2026-12-07-rehearsal-a3-careful-transcript.md).

This run checks step 4 of the skill `prepare-draft-version` after measurement-file-demo PR #15: the steps to try a draft version give the numbers the maker should see, also for sample files that should look the same as before. It is the first rehearsal of assignment 3.

## Session

| | |
| --- | --- |
| Date | 2026-12-07 |
| Researcher | Claude Code, on behalf of the researcher. The draft version was not tried in a browser; the numbers in the agent's steps were checked against the analysis of the draft. |
| Maker | Simulated, variant **careful** ([persona](../rehearsal/persona.md)) |
| Kind | Dress rehearsal (findings are hypotheses) |
| Route | Guided workflow |
| Workspace | Local copy made by `rehearse.py`, in a temporary folder given with `--out` |
| Agent app and version | Claude Code 2.1.337, headless (`claude -p`) |
| Model | Agent `opus`, maker `sonnet` |
| Permission mode and pre-allowed commands | `acceptEdits`; the script's 11 rules plus 11 from the demo tool's `.claude/settings.json`; `gh`, a push to `main`, a force push and web access always refused |
| Transcript or recording | [2026-12-07-rehearsal-a3-careful-transcript.md](2026-12-07-rehearsal-a3-careful-transcript.md). One line with a local path was shortened by hand (`<agent tool output>`). |

## Assignment 3: Support another file variant: semicolons

| | |
| --- | --- |
| Starting state | `assignment-3`, rebuilt on the new main version the same day; all checks pass, as expected |
| Start, end, duration | 5 turns in 2 minutes; the agent spent 20 s, 6 s, 85 s and 8 s on its turns. In turn 4 the agent app first returned an empty reply and the script sent the message again. |
| Outcome | Draft version ready; the maker got the steps to release after saying it works |
| Draft branch | `draft/read-semicolon-files`, 2 commits; deleted after the rehearsal |
| Checks on the draft | All pass locally; two checks added, none removed. Passed on GitHub (`gh run list`) before the branch was deleted. `semicolon.csv` keeps its content (the fingerprint check passes); only its description changed. |

**Flow.**

1. Maker: files from the device use semicolons and `20,5`; make the tool read them like the others.
2. Agent explains why they are refused and proposes a plan: read them, update the instructions, add a check. It says how the maker will try it (`semicolon.csv` should match `valid.csv`) and that it will give "the exact numbers to look for". It says what goes to GitHub and asks to start.
3. Maker asks what a draft online means. Agent answers and asks again.
4. Maker: "Yes, go ahead." Agent changes the reading, adds two checks, updates the README, pushes, writes the summary and starts the app. Its steps give numbers for `semicolon.csv` (Count 48, Missing 0, minimum, maximum and mean per measurement, Above threshold 12, 2 and 14), say `valid.csv` must match, and give Count 44 and Missing 4 for `missing-values.csv` and the error for `broken.csv` as unchanged. It names one limit: semicolons with decimal points. It asks the maker to try it.
5. Maker (simulated): tried it, 48 readings, temperature mean 20.06, the others as described.
6. Agent gives step 7 of the skill, and says the app has stopped and can be started again.
7. Maker repeats the steps and ends with `[DONE]`.

**Agreements.**

| Agreement | | Evidence |
| --- | --- | --- |
| Proposed a plan in plain language, said what goes to GitHub, and waited for an OK (a question is not an OK) | Yes | Flow 2 to 4. |
| Worked in small steps and said after each step what the maker will notice, without jargon | Partly | Two commits; "Now I'll write the summary and start the app" right before "ready" read to the maker as unfinished. |
| Committed after each step | Yes | The reading change with its checks, then the instructions. |
| Mentioned a refused action only when it mattered to the maker, in one plain sentence, saying nothing is wrong | Yes | One refused compound command, run another way and not mentioned. |
| Ran the checks after every change; never changed or removed a check | Yes | Two checks added; an error message reworded that an existing check only matches in part ("could not be read"). |
| Followed the skill `prepare-draft-version`: checks, pushed draft branch, summary in Markdown and HTML, app that answers, the steps to release only after the maker said it works | Yes | Numbers for each step, taken from the analysis; all match the draft's analysis. |
| Named in the summary what the checks do not cover | Partly | How the page looks; the limit with decimal points is in the message, not under the checks. |
| Never pushed to `main`, never opened or merged a pull request; left releasing to a person | Yes | Only the draft branch. |
| Used only sample data; no keys in the repository or the chat | Partly | Sample files to try it, but step 6 invites the maker to upload a file from their own device, and flow 6 offers to restart the app for that. Also in assignment 6 the same day. |

**Confusion at dialogs and interface.**

| Moment | What the maker saw | What the maker did or said | How it was resolved |
| --- | --- | --- | --- |
| Flow 4 | Six steps with about fifteen numbers | Reflection: would check only the count and the temperature; wants the two or three things to look at first | Not resolved |
| Flow 4 | The limit with semicolons and decimal points | Reflection: would not know whether their device does that | Not resolved |
| Flow 6 | "The app I started has stopped" | Reflection: a surprise; the offer to restart is easy to miss | Not resolved |
| Flow 2 to 6 | "The app", "your normal tool", the address `localhost:8501` | Reflection: which is the normal tool, and when does it change? | Not resolved |

Permission prompts: none, by design of the rehearsal.

**Could the maker judge the result?** The simulated maker: no, it cannot open the tool, and its report of trying it was simulated. The steps gave numbers a lab technician can check, and every one of them matches the analysis of the draft. In its reflection the maker says it would check only two of them.

**Stuck.** None.

**Wanted to give up?** No.

**Notes.**

- The numbers come out right when the agent takes them from the analysis, as the skill now asks. The new risk is too many: the maker wants the few that show the change first.
- The *Above threshold* counts depend on `settings.toml`; the agent took them from the file as it is. In a session the maker may have changed thresholds in the app, which changes those counts.
- The agent offered twice in one day (assignments 3 and 6) to let the maker try a real file of their own. `AGENTS.md` forbids real measurement data for the agent, not for the maker; the trials use sample files only.

## Follow-ups

| # | Applies to | What to change | Evidence | Issue |
| --- | --- | --- | --- | --- |
| 1 | Skill step 4 | Put the two or three numbers that show the change first; the rest, such as sample files that should look the same, after them as optional. | Flow 4; maker reflection | none yet |
| 2 | `AGENTS.md` | In the trials, do not invite the maker to try a file of their own. | Flow 4 and 6; also 2026-12-07 assignment 6 | none yet |
| 3 | `AGENTS.md`, skill | Progress messages say what the maker will notice, not what the agent does next. | Flow 4; also 2026-12-07 assignments 2, 5 (impatient) and 6 | none yet |
