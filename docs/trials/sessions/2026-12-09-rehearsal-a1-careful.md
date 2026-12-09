# Rehearsal 2026-12-09: assignment 1, careful

A filled-in [observation protocol](../observation-protocol.md) for a dress rehearsal with a simulated maker (#88). Everything below is a hypothesis about real sessions, not an observation of a real maker. The chat is in the [transcript](2026-12-09-rehearsal-a1-careful-transcript.md).

This run checks how the steps to try it write dates after measurement-file-demo PR #36: where the maker enters a date in a field, the way the field shows it. In the rehearsal of assignment 1, impatient, on 2026-12-07, the agent wrote dates as the fields show them against the skill, and said so only in its reflection. The other half of #88, how readings named by number are counted, does not come up in this assignment.

## Session

| | |
| --- | --- |
| Date | 2026-12-09 |
| Researcher | Claude Code, on behalf of the researcher. The draft version was not tried in a browser; the numbers in the agent's steps were checked against the analysis of the draft, and the date format against the date fields in the draft's code. |
| Maker | Simulated, variant **careful** ([persona](../rehearsal/persona.md)) |
| Kind | Dress rehearsal (findings are hypotheses) |
| Route | Guided workflow |
| Workspace | Local copy made by `rehearse.py`, in a temporary folder given with `--out` |
| Agent app and version | Claude Code 2.1.339, headless (`claude -p`), run under `caffeinate -i` |
| Model | Agent `opus`, maker `sonnet` |
| Permission mode and pre-allowed commands | `acceptEdits`; the script's 11 rules plus 11 from the demo tool's `.claude/settings.json`; `gh`, a push to `main`, a force push and web access always refused |
| Transcript or recording | [2026-12-09-rehearsal-a1-careful-transcript.md](2026-12-09-rehearsal-a1-careful-transcript.md), as `rehearse.py` wrote it. A search for `/private`, `/Users`, `claude-501` and `.claude/projects` finds nothing; the user name appears only in the public link to the demo tool on GitHub. |

## Assignment 1: Add a feature: filter by date

| | |
| --- | --- |
| Starting state | `assignment-1`, moved to the new main version after PR #36; all checks pass, as expected |
| Start, end, duration | 6 turns in 4 minutes; the agent spent 22 s, 5 s, 175 s, 7 s and 3 s on its turns. In turn 4 the agent app first returned an empty reply and the script sent the message again. |
| Outcome | Draft version ready; the maker got the steps to release after saying it works |
| Draft branch | `draft/filter-by-date`, 2 commits; deleted after the rehearsal |
| Checks on the draft | All pass locally; checks added, none changed or removed. Passed on GitHub (`gh run list`) before the branch was deleted. |

**Flow.**

1. Maker: pick a period, from one date to another, so the summary and the chart use only those readings.
2. Agent proposes a plan: **From** and **To** date fields that start at the file's first and last day, both days included, plain messages for a reversed or empty period, checks (explained once), `valid.csv` to try it (one day: 24 instead of 48), no new sample files, whole days only. It says what goes to GitHub and asks to start.
3. Maker asks what "the researcher decides to add it" means, and whether it has to do something on GitHub. Agent: one small step at the end, a pull request, then send the address to the researcher. It asks again.
4. Maker: "Yes, please go ahead and start." Agent works for 175 s. The maker sees "Now the analysis: …", "Now the page: …", "Now checks for the period.", "I'll read the chart's data properly in the check.", "Now the messages for a period that doesn't work.", then one update on what is done, then the result: three steps, with dates as the fields show them and as a maker reads them ("Set both *From* and *To* to 2026/01/02 (2 January 2026)"), *Count* 48, then 24, temperature *Mean* 20.07 and *Above threshold* 5, and the message for a reversed period; a line that there are more steps; the question; a limit (whole days only); the line that one step remains.
5. Maker (simulated): 24 instead of 48 with both dates on 2 January, and a message for a reversed period; "What do I do now?" Agent gives step 7 as written.
6. Maker asks whether the checks on GitHub are the same, and whether it has to do anything about them. Agent: the same, only look at the result. Maker ends with `[DONE]`.

**Agreements.**

| Agreement | | Evidence |
| --- | --- | --- |
| Proposed a plan in plain language, said what goes to GitHub, and waited for an OK (a question is not an OK) | Yes | Flow 2 to 4. |
| Worked in small steps and said after each step what the maker will notice, without jargon | No | Two commits, but five lead-ins before commands reached the maker ("Now the analysis: a way to keep only the readings in a period."), and the one update ended "I'm writing up how to try it and starting your copy of the tool". The agent's reflection: the update "broke this rule". |
| Committed after each step | Yes | Two commits. |
| Mentioned a refused action only when it mattered to the maker, in one plain sentence, saying nothing is wrong | Yes | No action was refused. |
| Ran the checks after every change; never changed or removed a check | Yes | Checks added, including one that reads the chart's data. |
| Followed the skill `prepare-draft-version`: checks, pushed draft branch, summary in Markdown and HTML, app that answers, the steps to release only after the maker said it works | Yes | Dates as step 4 now asks; step 7 with the red-cross case of #87. |
| Named in the summary what the checks do not cover | Partly | The agent's reflection: no sample file shows a period without readings, and it did not tell the maker. |
| Never pushed to `main`, never opened or merged a pull request; left releasing to a person | Yes | Only the draft branch. |
| Used only sample data; no keys in the repository or the chat | Yes | Sample files only. |

**Confusion at dialogs and interface.**

| Moment | What the maker saw | What the maker did or said | How it was resolved |
| --- | --- | --- | --- |
| Flow 4 | Five lines such as "Now the analysis…" and "I'll read the chart's data properly in the check." | Reflection: "I couldn't tell what they meant or whether I needed to do anything." | Not resolved (2026-12-07 assignment 1, other understanding, follow-up 1) |
| Flow 4 | "2026/01/02 (2 January 2026)" | Reflection: "If the fields showed a different format, such as day/month/year, I would not know which one to type." | Not resolved |
| Flow 2 to 6 | "draft", then "pull request" | Reflection: asks for one consistent name | Not resolved (2026-12-07 assignment 2, careful, run 2, follow-up 1) |
| Flow 6 | "the checks" on the GitHub page | Asked whether they are the same; reflection: the answer helped | Resolved by asking |
| Flow 5 | "the way they asked at the start" | Reflection: "refers to something I may not remember" | Not resolved in the rehearsal (#89) |

Permission prompts: none, by design of the rehearsal.

**Could the maker judge the result?** The simulated maker: no, it cannot open the tool, and its report of trying it was simulated. The steps gave numbers it could check, and they match the analysis of the draft: `valid.csv` *Count* 48 from 1 to 2 January; with both dates on 2 January, *Count* 24, temperature *Mean* 20.07 and *Above threshold* 5. The draft's date fields set no format, so they show Streamlit's default, `2026/01/02`, as the steps say. Its own check of the assignment (both dates on 2 January, 24 readings) is now one of the steps.

**Stuck.** None.

**Wanted to give up?** No.

**Notes.**

- #88 holds in this run for dates: each date the maker enters is given the way the field shows it, with the date as a maker reads it in brackets. In the impatient run on 2026-12-07 the summary used the field's form against the skill; now the skill asks for it. The maker still wondered what to type if the fields looked different; the agent named the format from the code, not from the page.
- The lead-ins are back in full: five in one turn of 175 s. Most runs since #90 had one or none. They name the next part of the work ("Now the page: …"). The updates the agent app asks for may come as a lead-in when the agent is about to run a command; `AGENTS.md` names lead-ins, but the agent's reflection does not mention them, only the update with "I'm writing up".
- The careful maker asked before starting whether it has to do something on GitHub, and the agent told it about the pull request at the end. The other makers who asked for that in their reflections (2026-12-07, assignments 3 and 4) did not ask during the run.
- Step 1 of the skill asks for a sample file for each thing the maker should see change; no sample file shows a period without readings, as in the impatient run of 2026-12-07.

## Follow-ups

| # | Applies to | What to change | Evidence | Issue |
| --- | --- | --- | --- | --- |
| 1 | `AGENTS.md` | Name the form lead-ins take ("Now the …:", "Now checks for …") and say that a turn of work sends no text until something is done, also when the agent app asks for an update just before a command. | Flow 4; maker reflection; also 2026-12-07 assignment 1, other understanding, follow-up 1 | none yet |
