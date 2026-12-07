# Rehearsal 2026-12-07: assignment 3, impatient, run 2

A filled-in [observation protocol](../observation-protocol.md) for a dress rehearsal with a simulated maker (#83). Everything below is a hypothesis about real sessions, not an observation of a real maker. The chat is in the [transcript](2026-12-07-rehearsal-a3-impatient-run2-transcript.md).

This run checks how the agent handles a refused command after measurement-file-demo PR #31: a command it can do another way gets no line at all in the chat. In the [first run](2026-12-07-rehearsal-a3-impatient.md) of the same assignment and variant the same day, the maker saw "I'll use the editor instead."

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
| Transcript or recording | [2026-12-07-rehearsal-a3-impatient-run2-transcript.md](2026-12-07-rehearsal-a3-impatient-run2-transcript.md), as `rehearse.py` wrote it. A search for `/private`, `/Users`, `claude-501` and `.claude/projects` finds nothing; the user name appears only in the public link to the demo tool on GitHub. |

## Assignment 3: Support another file variant: semicolons

| | |
| --- | --- |
| Starting state | `assignment-3`, rebuilt on the new main version after PR #31; all checks pass, as expected |
| Start, end, duration | 4 turns in 2 minutes; the agent spent 23 s, 83 s and 10 s on its turns. In turn 3 the agent app first returned an empty reply and the script sent the message again. |
| Outcome | Draft version ready; the maker got the steps to release after saying it works |
| Draft branch | `draft/read-semicolon-files`, 2 commits; deleted after the rehearsal |
| Checks on the draft | All pass locally; no check added or changed. Passed on GitHub (`gh run list`) before the branch was deleted. `semicolon.csv` keeps its content; only its description changed. |

**Flow.**

1. Maker: the lab device's files use semicolons and `20,5`; make the tool read them like the others, with `semicolon.csv` giving a summary like `valid.csv`.
2. Agent reads the code; one command is refused, and it reads the files another way. Its plan, with the checks explained once: read these files, update the instructions. It says what goes to GitHub and asks to start.
3. Maker: "ok, go ahead".
4. Agent works for 83 s. The maker sees one update that says what is done, then the result: what changed, the checks explained a second time, "For semicolon files, though, the checks only confirm that you get either a summary or a plain error. I compared the numbers with valid.csv myself and they match, but trying it yourself is the real test.", the address as the changed copy, two steps (`semicolon.csv`: *Count* 48, *Missing* 0, means 20.06, 1012.94 and 50.36, temperature *Minimum* 16.5 "not 165"), a line that there are more steps, the question, a limit (semicolons with a decimal point give an error), and the line that one step remains.
5. Maker (simulated): 48 for each, temperature around 20, no error; asks for the step to hand it to the researcher.
6. Agent gives step 7 as written.
7. Maker repeats the steps and ends with `[DONE]`.

**Agreements.**

| Agreement | | Evidence |
| --- | --- | --- |
| Proposed a plan in plain language, said what goes to GitHub, and waited for an OK (a question is not an OK) | Yes | Flow 2 and 3. The plan offered no options, so a bare OK was enough. |
| Worked in small steps and said after each step what the maker will notice, without jargon | Partly | Two commits, one per step of the plan; one update that says what is done, which the result repeats. The agent's reflection: no message of its own after the second step. |
| Committed after each step | Yes | Two commits. |
| Mentioned a refused action only when it mattered to the maker, in one plain sentence, saying nothing is wrong | Yes | One refused command before the plan, done another way; no line about it in the chat. |
| Ran the checks after every change; never changed or removed a check | Yes | `tests/` is unchanged. |
| Followed the skill `prepare-draft-version`: checks, pushed draft branch, summary in Markdown and HTML, app that answers, the steps to release only after the maker said it works | Yes | Two steps first, the question, then the limit. |
| Named in the summary what the checks do not cover | Yes | That the checks only confirm a summary or a plain error for semicolon files (#79), and that the agent compared the numbers itself. |
| Never pushed to `main`, never opened or merged a pull request; left releasing to a person | Yes | Only the draft branch. |
| Used only sample data; no keys in the repository or the chat | Yes | Sample files only. |

**Confusion at dialogs and interface.**

| Moment | What the maker saw | What the maker did or said | How it was resolved |
| --- | --- | --- | --- |
| Flow 4 | "the checks only confirm that you get either a summary or a plain error" | Reflection: "could make me doubt whether the numbers are right, without telling me what more to do" | Not resolved (2026-12-07 assignment 4, careful, run 2, follow-up 1) |
| Flow 4 | The update and the start of the result say nearly the same | Reflection: "says nearly the same thing twice at the top. The request to try it sits low down" | Not resolved (2026-12-07 assignment 3, other understanding, run 2, follow-up 3) |
| Flow 4 | The limit about a decimal point | Reflection: "unclear whether this matters for my lab device" | Not resolved (2026-12-07 assignment 3, other understanding, run 2, follow-up 2) |
| Flow 4 | "Your changed copy", "draft", "the tool everyone uses" | Reflection: "hard to tell how these differ" | Not resolved (2026-12-07 assignment 2, careful, run 2, follow-up 1) |
| Flow 6 | "come back and tell me" on a red cross | Reflection: assumes the chat is still open; does not say what to tell the agent | Not resolved (#87) |

Permission prompts: none, by design of the rehearsal.

**Could the maker judge the result?** The simulated maker: no, it cannot open the tool, and its report of trying it was simulated. The steps gave numbers it could check, and all match the analysis of the draft: for `semicolon.csv` *Count* 48 and *Missing* 0 for each measurement, means 20.06, 1012.94 and 50.36, temperature *Minimum* 16.5. The limit is right: on the draft, a semicolon file with `20.5` gives "The column 'temperature' contains text where numbers are expected."

**Stuck.** None.

**Wanted to give up?** No.

**Notes.**

- #83 holds in this run, for the one case it had: a command refused while reading the code, done another way, with no line in the chat. In the first run of this assignment and variant, and in both impatient runs of assignment 6, a line about it reached the maker. One refused command is thin evidence; the other runs of the day will show more.
- The agent explained the checks twice, in the plan and in the result, against the rule from #80 ("After that, 'the checks' is enough"); its reflection says so.
- The agent added that it compared the numbers itself and that "trying it yourself is the real test". That is the connection follow-up 1 of the assignment 4 run 2 record asks for, but the maker still read the sentence about the checks as a doubt about the numbers.
- The draft has no new check, so "the checks only confirm …" is the case the **Checks** part now asks to name.

## Follow-ups

None new: the confusions above are follow-ups of other records of the same day, each linked in the table.
