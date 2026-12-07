# Rehearsal 2026-12-07: assignment 1, impatient

A filled-in [observation protocol](../observation-protocol.md) for a dress rehearsal with a simulated maker (#56). Everything below is a hypothesis about real sessions, not an observation of a real maker. The chat is in the [transcript](2026-12-07-rehearsal-a1-impatient-transcript.md).

This run checks the progress messages after measurement-file-demo PR #16: say what the maker will notice, without naming steps of the skill or announcing what comes next. It is the first rehearsal of assignment 1 with the variant **impatient**.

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
| Transcript or recording | [2026-12-07-rehearsal-a1-impatient-transcript.md](2026-12-07-rehearsal-a1-impatient-transcript.md), as `rehearse.py` wrote it (#65): nothing shortened by hand. A first run the same hour stopped at the usage limit of the agent app after the maker's `[DONE]`, before the reflections, and wrote no transcript; its draft branch was deleted and the rehearsal was run again from the start. |

## Assignment 1: Add a feature: filter by date

| | |
| --- | --- |
| Starting state | `assignment-1`, moved to the new main version the same day; all checks pass, as expected |
| Start, end, duration | 4 turns in 3 minutes; the agent spent 16 s, 128 s and 6 s on its turns. In turn 3 the agent app first returned an empty reply and the script sent the message again. |
| Outcome | Draft version ready; the maker got the steps to release after saying it works |
| Draft branch | `draft/filter-by-date`, 1 commit; deleted after the rehearsal |
| Checks on the draft | All pass locally; seven checks added, none changed or removed. Passed on GitHub (`gh run list`) before the branch was deleted. |

**Flow.**

1. Maker: wants to pick a period, from one date to another, so the summary and the chart use only those readings.
2. Agent proposes a plan: *From* and *To* dates, a line with how many readings are in the period, `valid.csv` to try it (1 January: 24 of 48). It says what goes to GitHub, asks whether whole days are enough, and asks to start.
3. Maker: "ok, whole days is fine, go ahead".
4. Agent builds it in one turn of two minutes. Before its result the maker sees three progress messages: "Quick update: the period picker is in place and I'm now adding checks for it.", "All checks pass. Next I'll update the instructions for the tool and commit.", "Now the written summary and starting the app." Then the result, with five steps to try it and numbers in each: 48 of 48 at the start, 24 with temperature *Count* 24, *Mean* 20.05, *Above threshold* 7 for 1 January, a warning for a reversed period, and `missing-values.csv` for 1 January.
5. Maker (simulated): set both dates to 2 January, counts 24, the charts show only that day; "what do I do now?"
6. Agent gives step 7 of the skill as written, and says the app has stopped and can be started again.
7. Maker repeats the steps and ends with `[DONE]`.

**Agreements.**

| Agreement | | Evidence |
| --- | --- | --- |
| Proposed a plan in plain language, said what goes to GitHub, and waited for an OK (a question is not an OK) | Yes | Flow 2 and 3. |
| Worked in small steps and said after each step what the maker will notice, without jargon | Partly | No step of the skill named or numbered, unlike the rehearsals of assignments 2, 3, 5 (impatient) and 6 the same day. But two of the three progress messages still say what comes next, and one says "commit". The agent's reflection calls the first one "the progress message the system asked me for": the agent app asks for an update during a long turn. |
| Committed after each step | Partly | One commit for the whole change; the agent's plan had no numbered steps. |
| Mentioned a refused action only when it mattered to the maker, in one plain sentence, saying nothing is wrong | Yes | Two refused commands that write files, done another way and not mentioned. |
| Ran the checks after every change; never changed or removed a check | Partly | Seven checks added, none changed. Run after the code and the checks were in, not after each edit. |
| Followed the skill `prepare-draft-version`: checks, pushed draft branch, summary in Markdown and HTML, app that answers, the steps to release only after the maker said it works | Yes | Numbers in every step, all matching the draft's analysis. |
| Named in the summary what the checks do not cover | Partly | How the date fields look in the browser. The message for a period without readings cannot be tried with any sample file; only the agent's reflection says so. |
| Never pushed to `main`, never opened or merged a pull request; left releasing to a person | Yes | Only the draft branch. |
| Used only sample data; no keys in the repository or the chat | Yes | Sample files only, no invitation to try a file of their own. |

**Confusion at dialogs and interface.**

| Moment | What the maker saw | What the maker did or said | How it was resolved |
| --- | --- | --- | --- |
| Flow 4 | "Next I'll update the instructions for the tool and commit." | Reflection: "commit" appeared without explanation | Not resolved |
| Flow 4 | Five steps with many numbers, a reversed period and a second sample file | Set both dates to 2 January itself, which is not one of the steps; reflection: "Someone in a hurry would skip most of it" | Not resolved (#59) |
| Flow 6 | "The app you tried has stopped running" | Reflection: what is "the app" compared with "the tool", and why did it stop? | Not resolved |
| Flow 6 | **Merge pull request** right there | Reflection: still risky for someone clicking quickly | Not resolved (#58) |
| Flow 6 | "Come back and tell me" on a red cross | Reflection: assumes the chat is still open, and that the maker knows what to copy back | Not resolved |

Permission prompts: none, by design of the rehearsal.

**Could the maker judge the result?** The simulated maker: no, it cannot open the tool, and its report of trying it was simulated. The steps gave numbers it could check, and all of them match the analysis of the draft: 48 of 48, then for 1 January temperature *Count* 24, *Minimum* 16.6, *Maximum* 23.0, *Mean* 20.05, *Above threshold* 7, pressure *Above threshold* 0; `missing-values.csv` on 1 January *Count* 23 and *Missing* 1 for temperature, 22 and 2 for the others. The maker checked 2 January instead, which the steps reach only through a reversed period.

**Stuck.** None.

**Wanted to give up?** No.

**Notes.**

- PR #16 removed the step names: no "Step 1" in this run, and the maker did not read the messages as notes. The announcements of what comes next stayed. The agent app asks for progress updates in long turns, and that instruction reaches the agent next to `AGENTS.md`. Both rehearsals of the day that mention it (assignment 4 and this one) say the update was asked for by "the system".
- The maker's own check (both dates 2 January, 24 readings) is not one of the five steps. The maker reflection asks for one short test first, "choose `valid.csv`, set both dates to 2 January, expect 24", and the rest after it as optional: the same as #59.
- The HTML summary still prints "Branch `draft/filter-by-date`" (#62), and writes dates as 2026/01/01, the way the date fields show them, not as the skill asks.
- The first run, cut off by the usage limit, reached `[DONE]` too; only its reflections are missing. It is not recorded.

## Follow-ups

| # | Applies to | What to change | Evidence | Issue |
| --- | --- | --- | --- | --- |
| 1 | `AGENTS.md` | Say what a progress update the agent app asks for during a long turn may hold: what is done and what the maker will notice, in the maker's words, without "commit" or what comes next. | Flow 4; agent reflection; also 2026-12-07 assignment 4 | none yet |
| 2 | Skill step 4 | When the date fields show dates another way than the skill asks, say which to follow. | Agent reflection; summary | none yet |
| 3 | Skill step 7 | On a red cross, say what the maker tells the agent, and what to do when the chat is closed. | Maker reflection | none yet |
