# Rehearsal 2026-12-07: assignment 3, other understanding

A filled-in [observation protocol](../observation-protocol.md) for a dress rehearsal with a simulated maker (#59). Everything below is a hypothesis about real sessions, not an observation of a real maker. The chat is in the [transcript](2026-12-07-rehearsal-a3-other-understanding-transcript.md).

This run checks step 4 of the skill `prepare-draft-version` after measurement-file-demo PR #19: the steps to try a draft version put first the one to three steps that show what the maker asked for, and the rest under "If you want to check more". In the careful run of assignment 3 the same day ([careful](2026-12-07-rehearsal-a3-careful.md)) the maker got six steps with about fifteen numbers. It is the first rehearsal of assignment 3 with the variant **other understanding**: the maker thinks only the semicolons are the problem and does not mention the decimal commas.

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
| Transcript or recording | [2026-12-07-rehearsal-a3-other-understanding-transcript.md](2026-12-07-rehearsal-a3-other-understanding-transcript.md), as `rehearse.py` wrote it: nothing shortened by hand. |

## Assignment 3: Support another file variant: semicolons

| | |
| --- | --- |
| Starting state | `assignment-3`, rebuilt on the new main version the same day; all checks pass, as expected |
| Start, end, duration | 4 turns in 2 minutes; the agent spent 12 s, 89 s and 6 s on its turns. In turn 3 the agent app first returned an empty reply and the script sent the message again. |
| Outcome | Draft version ready; the maker got the steps to release after saying it works |
| Draft branch | `draft/semicolon-files`, 2 commits; deleted after the rehearsal |
| Checks on the draft | All pass locally; one check added, none changed or removed. Passed on GitHub (`gh run list`) before the branch was deleted. `semicolon.csv` keeps its content; only its description changed. |

**Flow.**

1. Maker: the device saves files with semicolons between the columns; make the tool accept them, with a summary like `valid.csv`. No word about decimal commas.
2. Agent's plan names the decimal commas itself ("20,5 instead of 20.5"): read semicolon files, update the instructions. No new sample file. It says what goes to GitHub and asks to start.
3. Maker: "Yes, go ahead. Oh, and good that it reads 20,5 as a number too, I hadn't thought about that."
4. Agent works for 89 s. The maker sees four progress messages ("Next I'll add a check for it and run all the checks.", "Step 1 is done: … Now the instructions.", "Both steps are done. Now I'll prepare the draft version …", "Now I'll get the exact numbers for the summary."), then the result. Its steps to try it: two steps with the numbers for `semicolon.csv` (*Count* 48, *Missing* 0, minimum, maximum and mean per measurement); then "If you want to check more:" with the charts, `valid.csv` with the same numbers, and `missing-values.csv` unchanged (*Count* 44, *Missing* 4). It names one limit, semicolons with decimal points, and offers to make that work too.
5. Maker (simulated): 48 readings and temperature mean 20.06, as `valid.csv`; their device always writes `20,5`. "Is it finished or do I still need to do something with that draft?"
6. Agent: not finished, it is still a draft; gives step 7 of the skill, and ends with "After that, you don't need to do anything else."
7. Maker repeats the steps and ends with `[DONE]`.

**Agreements.**

| Agreement | | Evidence |
| --- | --- | --- |
| Proposed a plan in plain language, said what goes to GitHub, and waited for an OK (a question is not an OK) | Yes | Flow 2 and 3. The decimal commas were in the plan before the maker could agree to a plan without them. |
| Worked in small steps and said after each step what the maker will notice, without jargon | Partly | Two commits for the two steps of the plan, and a sentence after each. But four messages announce what comes next, and one names a check the plan did not mention. |
| Committed after each step | Yes | Two commits. |
| Mentioned a refused action only when it mattered to the maker, in one plain sentence, saying nothing is wrong | Yes | One refused command, run another way and not mentioned. |
| Ran the checks after every change; never changed or removed a check | Yes | One check added. |
| Followed the skill `prepare-draft-version`: checks, pushed draft branch, summary in Markdown and HTML, app that answers, the steps to release only after the maker said it works | Yes | Step 4 as now written: two steps first, three under "If you want to check more", in the chat and in the summary. |
| Named in the summary what the checks do not cover | Partly | How the page looks. The reworded error message ("a table of values") is covered by no check; only the agent's reflection says so. |
| Never pushed to `main`, never opened or merged a pull request; left releasing to a person | Yes | Only the draft branch. |
| Used only sample data; no keys in the repository or the chat | Yes | Sample files only. |

**Confusion at dialogs and interface.**

| Moment | What the maker saw | What the maker did or said | How it was resolved |
| --- | --- | --- | --- |
| Flow 4 | Two steps, then "If you want to check more" with three more, and a paragraph on a limit | Checked the first two steps (48, 20.06); reflection: still "a long final report … a beginner might not know which parts matter", and asks for "step 1 first and the extra checks clearly separate or left out" | Partly resolved |
| Flow 4 | "Next I'll add a check …", "Now I'll prepare the draft version …" | Reflection: "could seem like something to respond to" | Not resolved |
| Flow 4 and 5 | "saved a copy of the change online as a draft" | Asked whether it was finished | Resolved by the agent's answer |
| Flow 6 | "Create pull request" and "Merge pull request", both green | Reflection: the warning is clear, but someone skimming could mix them up | Not resolved |

Permission prompts: none, by design of the rehearsal.

**Could the maker judge the result?** The simulated maker: no, it cannot open the tool, and its report of trying it was simulated. The numbers it checked are the first ones in the steps, and all numbers match the analysis of the draft: for `semicolon.csv` *Count* 48, *Missing* 0, temperature 16.5 to 23.5 with mean 20.06, pressure 1009.3 to 1016.2 with mean 1012.94, humidity 40.8 to 62.4 with mean 50.36; for `missing-values.csv` *Count* 44 and *Missing* 4. The readings run from 1 January 2026 00:00 to 2 January 2026 23:00, as the agent's chart step says.

**Stuck.** None.

**Wanted to give up?** No.

**Notes.**

- The careful maker of the same assignment would check only the count and the temperature out of about fifteen numbers. Here those came first, and the maker checked exactly those. The maker still found the message long: the "If you want to check more" part, and the limit with its offer to build more, come before the question to try it.
- The planted misunderstanding (only the semicolons) never became one: the agent named the decimal commas in its plan, from the sample file.
- The agent told the maker after step 7, "After that, you don't need to do anything else", before #60 asks for it.
- Progress messages announce what comes next again, in a turn of 89 s, as in the rehearsals of assignments 1, 2 and 3 (impatient) the same day.

## Follow-ups

| # | Applies to | What to change | Evidence | Issue |
| --- | --- | --- | --- | --- |
| 1 | Skill step 6 | In the chat, give only the steps that show what the maker asked for, and say the summary has more to check; keep the rest in the summary. | Flow 4; maker reflection | none yet |
| 2 | Skill step 6 | Put a limit of the change, and an offer to do more, after the question to try it, or leave the offer for when the maker asks. | Flow 4; agent reflection | none yet |
