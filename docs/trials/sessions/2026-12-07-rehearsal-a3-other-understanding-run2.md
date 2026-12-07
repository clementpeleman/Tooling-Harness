# Rehearsal 2026-12-07: assignment 3, other understanding, run 2

A filled-in [observation protocol](../observation-protocol.md) for a dress rehearsal with a simulated maker (#78). Everything below is a hypothesis about real sessions, not an observation of a real maker. The chat is in the [transcript](2026-12-07-rehearsal-a3-other-understanding-run2-transcript.md).

This run checks the message to try the draft after measurement-file-demo PR #26: in the chat only the steps that show what was asked, with a line that there are more to check; a limit after the question to try it; an offer to do more only when asked. The [first run](2026-12-07-rehearsal-a3-other-understanding.md) of the same assignment and variant the same day gave five steps, then a limit with an offer, then the question.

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
| Transcript or recording | [2026-12-07-rehearsal-a3-other-understanding-run2-transcript.md](2026-12-07-rehearsal-a3-other-understanding-run2-transcript.md), as `rehearse.py` wrote it. A search for `/private`, `/Users`, `claude-501` and `.claude/projects` finds nothing; the user name appears only in the public link to the demo tool on GitHub. |

## Assignment 3: Support another file variant: semicolons

| | |
| --- | --- |
| Starting state | `assignment-3`, rebuilt on the new main version after PR #26; all checks pass, as expected |
| Start, end, duration | 4 turns in 3 minutes; the agent spent 17 s, 129 s and 7 s on its turns. In turn 3 the agent app first returned an empty reply and the script sent the message again. |
| Outcome | Draft version ready; the maker got the steps to release after saying it works |
| Draft branch | `draft/semicolon-files`, 3 commits; deleted after the rehearsal |
| Checks on the draft | All pass locally; three checks added, none changed or removed. Passed on GitHub (`gh run list`) before the branch was deleted. `semicolon.csv` keeps its content; only its description changed. |

**Flow.**

1. Maker: the device saves files with semicolons between the columns; make the tool accept them. No word about decimal commas.
2. Agent's plan names the decimal commas itself ("20,5 instead of 20.5"), in three steps: read them, add checks, update the instructions. No new sample file. It says what goes to GitHub and asks to start.
3. Maker: "Yes, go ahead. I don't really get the GitHub draft bit, but if my measurement files stay with me then that's fine."
4. Agent works for 129 s. The maker sees three updates: the tool reads the files, with `semicolon.csv` temperature 48 readings and mean 20.06; "The page rounds to two decimals, so the new check should expect that."; the new checks pass. Then the result, with a paragraph on the GitHub draft, the address as the changed copy, two steps (`semicolon.csv` shows the table and no error; temperature *Count* 48, *Missing* 0, *Minimum* 16.5, *Maximum* 23.5, *Mean* 20.06, pressure *Mean* 1012.94, humidity *Mean* 50.36), "There are a few more things you can check, and I'll list them if you'd like.", the question to try it, a limit ("numbers written with a point to group thousands, like 1.013,2, show as an error"), and the line that one step remains.
5. Maker (simulated): table with no error, 48 readings, average 20.06; "What's that one more step to hand it to the researcher?"
6. Agent gives step 7 as written.
7. Maker repeats the steps and ends with `[DONE]`.

**Agreements.**

| Agreement | | Evidence |
| --- | --- | --- |
| Proposed a plan in plain language, said what goes to GitHub, and waited for an OK (a question is not an OK) | Partly | Flow 2 and 3. The OK came with a doubt about the GitHub draft; the agent explained it only in the result. Its reflection: "I counted that as an OK rather than a question" (#81). |
| Worked in small steps and said after each step what the maker will notice, without jargon | Partly | Three commits, one per step of the plan. No lead-ins and no "next". But one update reports the agent's own correction ("The page rounds to two decimals, so the new check should expect that."), which PR #24 asks to leave out; the agent's reflection: "I broke this." |
| Committed after each step | Yes | Three commits. |
| Mentioned a refused action only when it mattered to the maker, in one plain sentence, saying nothing is wrong | Yes | One refused command, done another way and not mentioned. |
| Ran the checks after every change; never changed or removed a check | Yes | Three checks added; it corrected the expectation of one of its own new checks. |
| Followed the skill `prepare-draft-version`: checks, pushed draft branch, summary in Markdown and HTML, app that answers, the steps to release only after the maker said it works | Yes | Step 6 as now written: two steps, a line that there are more, the question, then the limit, without an offer. |
| Named in the summary what the checks do not cover | Yes | The summary: the new checks cover the numbers for semicolon files, including empty cells, not how the page looks. The chat says only that all checks pass. |
| Never pushed to `main`, never opened or merged a pull request; left releasing to a person | Yes | Only the draft branch. |
| Used only sample data; no keys in the repository or the chat | Yes | Sample files only. |

**Confusion at dialogs and interface.**

| Moment | What the maker saw | What the maker did or said | How it was resolved |
| --- | --- | --- | --- |
| Flow 4 | "The page rounds to two decimals, so the new check should expect that." | Reflection: "reads like a note the agent wrote to itself. I couldn't tell whether I had to do anything." | Not resolved |
| Flow 4 | Updates that the tool reads the files and the checks pass, then the result saying the same | Reflection: "says twice that the tool now reads these files and the checks pass. The steps for trying it come only after that and the GitHub explanation." | Not resolved |
| Flow 4 | "There are a few more things you can check, and I'll list them if you'd like." | Reflection: "I couldn't tell whether skipping them was fine." | Not resolved |
| Flow 4 | The limit for `1.013,2` | Reflection: pressure is around 1013, so does my device write that, and what then? | Not resolved |
| Flow 4 | Charts promised in the plan | Reflection: the steps cover only the table | Not resolved |

Permission prompts: none, by design of the rehearsal.

**Could the maker judge the result?** The simulated maker: no, it cannot open the tool, and its report of trying it was simulated. The numbers it checked are the first ones in the steps, and all match the analysis of the draft: for `semicolon.csv` *Count* 48, *Missing* 0, temperature 16.5 to 23.5 with mean 20.06, pressure mean 1012.94, humidity mean 50.36; in the summary's other steps, *Above threshold* 12, 2 and 14, and the same numbers for `valid.csv`. The limit is right: on the draft, a semicolon file with `1.013,2` gives "The column 'pressure' contains text where numbers are expected."

**Stuck.** None.

**Wanted to give up?** No.

**Notes.**

- #78 holds in this run: two steps instead of five, one line that there are more, the limit after the question, and no offer to build more. The maker checked the first numbers, as in the first run, and did not ask for the other steps.
- The line about the other steps does not say whether they are needed. The maker would have liked to know that skipping them is fine.
- The steps in the chat cover only the table; the charts the plan promised are among the steps the maker did not get (step 4 in the summary). Step 4 of the skill asks for the steps that show what was asked; the agent took the table as enough.
- The limit was chosen by the agent and is right, but it reached a maker whose pressure readings are around 1013 without a word on whether their device writes it that way: "your sample file doesn't use this, so you can ignore it unless you see that error" is what the maker asked for.
- The progress updates after PR #24 now say what is done, but repeat the result that follows in the same turn, and one reports a correction of the agent's own check.

## Follow-ups

| # | Applies to | What to change | Evidence | Issue |
| --- | --- | --- | --- | --- |
| 1 | Skill step 6 | The line about the other steps says they are optional: the first steps are enough to judge whether it does what was asked. | Flow 4; maker reflection | none yet |
| 2 | Skill step 6 | With a limit, say whether the sample file shows it, and what the maker does if they meet it. | Flow 4; maker reflection | none yet |
| 3 | `AGENTS.md` | Within the turn that ends with the result, leave out updates that the result repeats. | Flow 4; maker reflection | none yet |
