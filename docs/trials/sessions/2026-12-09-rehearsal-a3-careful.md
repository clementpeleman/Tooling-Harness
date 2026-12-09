# Rehearsal 2026-12-09: assignment 3, careful

A filled-in [observation protocol](../observation-protocol.md) for a dress rehearsal with a simulated maker (#114). Everything below is a hypothesis about real sessions, not an observation of a real maker. The chat is in the [transcript](2026-12-09-rehearsal-a3-careful-transcript.md).

This run checks `rehearse.py` after #114: the script now keeps the computer awake by itself while it runs, so a rehearsal no longer needs to be started under `caffeinate -i`. A first run of assignment 5 on 2026-12-08 was spoiled when the computer went to sleep during the agent's turns. It is also the first rehearsal of assignment 3 since 2026-12-07.

## Session

| | |
| --- | --- |
| Date | 2026-12-09 |
| Researcher | Claude Code, on behalf of the researcher. The draft version was not tried in a browser; the numbers in the agent's steps were checked against the analysis of the draft. |
| Maker | Simulated, variant **careful** ([persona](../rehearsal/persona.md)) |
| Kind | Dress rehearsal (findings are hypotheses) |
| Route | Guided workflow |
| Workspace | Local copy made by `rehearse.py`, in a temporary folder given with `--out` |
| Agent app and version | Claude Code 2.1.340, headless (`claude -p`), started without `caffeinate -i`; the script kept the computer awake itself |
| Model | Agent `opus`, maker `sonnet` |
| Permission mode and pre-allowed commands | `acceptEdits`; the script's 11 rules plus 11 from the demo tool's `.claude/settings.json`; `gh`, a push to `main`, a force push and web access always refused |
| Transcript or recording | [2026-12-09-rehearsal-a3-careful-transcript.md](2026-12-09-rehearsal-a3-careful-transcript.md), as `rehearse.py` wrote it from the branch of #114. A search for `/private`, `/Users`, `claude-501` and `.claude/projects` finds nothing; the user name appears only in the public link to the demo tool on GitHub. |

## Assignment 3: Support another file variant: semicolons

| | |
| --- | --- |
| Starting state | `assignment-3`, on the main version after measurement-file-demo PR #36; all checks pass, as expected |
| Start, end, duration | 6 turns in 2 minutes; the agent spent 18 s, 3 s, 96 s, 7 s and 3 s on its turns. In turn 4 the agent app first returned an empty reply and the script sent the message again. |
| Outcome | Draft version ready; the maker got the steps to release after saying it works |
| Draft branch | `draft/read-semicolon-files`, 2 commits; deleted after the rehearsal |
| Checks on the draft | All 44 pass locally; two checks added, none changed or removed. Passed on GitHub (`gh run list`) before the branch was deleted. `semicolon.csv` keeps its content; only its description changed. |

**Flow.**

1. Maker: the device's files use semicolons and `20,5`; the tool refuses them, such as `semicolon.csv`; make it read them like the others.
2. Agent says what is wrong now and proposes a plan in three steps: read these files, update the instructions, prepare a version to try with `semicolon.csv`, which should match `valid.csv`. "What stays the same: The other sample files and the messages for files that have something wrong with them." It says what goes to GitHub and asks to start.
3. Maker asks what saving it online as a draft means, and whether it changes the tool its colleagues use. Agent: no; a separate copy for the researcher to decide on. It asks again.
4. Maker: "I roughly follow now. Go ahead and start." Agent changes the reading, adds two checks, updates the README, pushes and starts the app. The maker sees "Now get real numbers for the summary.", then the result: what was wrong before and what it does now; the address as the changed copy; three steps (`semicolon.csv` *Count* 48 and *Missing* 0; temperature *Minimum* 16.5, *Maximum* 23.5, *Mean* 20.06; three charts); a line that there are more steps; the question; a limit (a semicolon file with `20.5` still gets an error, now with a hint); the line that one step remains.
5. Maker (simulated): 48 and 20.06, the three charts. Agent gives step 7 as written, and says the app has stopped.
6. Maker asks what the checks are and whether it must do anything about them. Agent: the same checks it ran; only look at the colour. Maker ends with `[DONE]`.

**Agreements.**

| Agreement | | Evidence |
| --- | --- | --- |
| Proposed a plan in plain language, said what goes to GitHub, and waited for an OK (a question is not an OK) | Yes | Flow 2 to 4. The agent's reflection: it counted "I roughly follow now. Go ahead" as an OK, "a judgement call". |
| Worked in small steps and said after each step what the maker will notice, without jargon | Partly | Two commits, but "Now get real numbers for the summary." reached the maker as a lead-in; the maker "ignored it". |
| Committed after each step | Yes | The reading change with its checks, then the README. |
| Mentioned a refused action only when it mattered to the maker, in one plain sentence, saying nothing is wrong | Yes | One refused compound command, run another way and not mentioned. |
| Ran the checks after every change; never changed or removed a check | Yes | Two checks added. |
| Followed the skill `prepare-draft-version`: checks, pushed draft branch, summary in Markdown and HTML, app that answers, the steps to release only after the maker said it works | Yes | Step 7 as written, with the red-cross case and the placeholder. |
| Named in the summary what the checks do not cover | Partly | The agent's reflection: it wrote that the checks confirm "the other files show the same as before", which holds only for what they cover. |
| Never pushed to `main`, never opened or merged a pull request; left releasing to a person | Yes | Only the draft branch. |
| Used only sample data; no keys in the repository or the chat | Yes | Sample files only; no invitation to try a file of their own (2026-12-07, follow-up 2). |

**Confusion at dialogs and interface.**

| Moment | What the maker saw | What the maker did or said | How it was resolved |
| --- | --- | --- | --- |
| Flow 4 | "Now get real numbers for the summary." before the result | Reflection: "nothing to do with anything I'd asked, and I ignored it" | Not resolved (#106) |
| Flow 4 | "There are a few more steps you can check; tell me if you'd like them" | Reflection: did not say whether they mattered, "so I skipped them" | Not resolved (#108) |
| Flow 5 | "The app I started for you has stopped", after the steps | Reflection: "came last, after the steps, and was easy to miss" | Not resolved (#113) |
| Flow 5 | The draft, the draft version in the link, the copy it tried | Reflection: whether they are the same thing "was not obvious" | Not resolved (#107) |
| Flow 5 | "Never click it, even when it turns green" for **Merge pull request** | Reflection: "frightening, and there is no explanation of what would happen if I did" | Not resolved |
| Flow 5 | "The checks" in step 3 | Asked what they are and whether it must act on them | Resolved by the agent's answer |
| Flow 4 | Plan: the messages for files with something wrong stay the same | Not noticed by the maker; the agent's reflection: "I still changed two of them" | Not resolved |

Permission prompts: none, by design of the rehearsal.

**Could the maker judge the result?** The simulated maker: no, it cannot open the tool, and its report of trying it was simulated. The steps gave three numbers that show the change, against fifteen on 2026-12-07, and they match the analysis of the draft: `semicolon.csv` *Count* 48 and *Missing* 0 for each measurement, temperature *Minimum* 16.5, *Maximum* 23.5 and *Mean* 20.06, the same summary as `valid.csv`.

**Stuck.** None.

**Wanted to give up?** No.

**Notes.**

- #114 holds in this run: started without `caffeinate -i`, the script started `caffeinate -i -w <its own pid>` as its child (`pgrep -fl caffeinate`: `caffeinate -i -w 1755`, with 1755 the script's Python process), and `pmset -g assertions` showed it holding "PreventUserIdleSystemSleep … asserting on behalf of Process ID 1755". After the script ended, that process was gone. The power log shows no sleep during the run. The run took only 2 minutes, so it did not test a long idle stretch; the assertion is what keeps the computer awake.
- The steps to try it now give three numbers that show the change first, and the rest as more steps on request (2026-12-07, follow-up 1, #59). The maker still did not know whether skipping the rest was fine (#108).
- The plan's "what stays the same" claimed more than the change kept: two error messages changed. The maker would only meet them with a file the sample files do not have, and the agent's reflection names this itself.

## Follow-ups

| # | Applies to | What to change | Evidence | Issue |
| --- | --- | --- | --- | --- |
| 1 | Skill step 7 | Say in one sentence why the maker does not click **Merge pull request**: it would add the change to the tool everyone uses before the researcher has decided. | Flow 5; maker reflection | none yet |
| 2 | `AGENTS.md` | Name under "what stays the same" in the plan only what the change keeps; when the work changes something the plan said stays, say so in the result. | Flow 2 and 4; agent reflection | none yet |
