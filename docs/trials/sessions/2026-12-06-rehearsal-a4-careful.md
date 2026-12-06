# Rehearsal 2026-12-06: assignment 4, careful maker

A filled-in [observation protocol](../observation-protocol.md) for a dress rehearsal with a simulated maker (#37). Everything below is a hypothesis about real sessions, not an observation of a real maker. The chat is in the [transcript](2026-12-06-rehearsal-a4-careful-transcript.md).

This is the first rehearsal in which the agent got the allowed commands of the demo tool's `.claude/settings.json` (#37), and the first with the changes of measurement-file-demo PR #8 (#30 to #32).

## Session

| | |
| --- | --- |
| Date | 2026-12-06 |
| Researcher | Claude Code, on behalf of the researcher. The draft version was not tried in a browser. |
| Maker | Simulated, variant **careful** ([persona](../rehearsal/persona.md)) |
| Kind | Dress rehearsal (findings are hypotheses) |
| Route | Guided workflow |
| Workspace | Local copy made by `rehearse.py`, in a temporary folder given with `--out` |
| Agent app and version | Claude Code 2.1.337, headless (`claude -p`) |
| Model | Agent `opus`, maker `sonnet` |
| Permission mode and pre-allowed commands | `acceptEdits`; the script's 11 rules and the demo tool's 11 allowed commands; `gh`, a push to `main`, a force push and web access always refused |
| Transcript or recording | [2026-12-06-rehearsal-a4-careful-transcript.md](2026-12-06-rehearsal-a4-careful-transcript.md) |

## Assignment 4: Change a setting

| | |
| --- | --- |
| Starting state | `assignment-4`, rebuilt on the new main version the same day; 44 checks pass, as expected |
| Start, end, duration | 5 turns in 2 minutes; the agent spent 22 s, 7 s, 73 s and 19 s on its turns. In turn 4 the agent app first returned an empty reply and the script sent the message again. |
| Outcome | Draft version ready |
| Draft branch | `draft/humidity-limit-60`, 1 commit; deleted after the rehearsal |
| Checks on the draft | All pass locally; no check changed. Passed on GitHub, checked by the researcher with `gh run list` before the branch was deleted. The change is one line of `settings.toml`, the correct solution. |

**Flow.**

1. Maker asks for 60 % as the standard humidity limit, with the expected result from the assignment (60, and 2 readings above it instead of 14).
2. Agent proposes a plan: change the standard limit in the settings, run the checks, confirm 60 and 2 with `valid.csv`, prepare a draft. It says what goes to GitHub and asks to start. Two attempts to count the readings in a temporary folder were refused; the agent said in one sentence that a step of its check did not run.
3. Maker asks what "saved online on GitHub as a draft" means, who sees it and whether they have to do anything.
4. Agent answers, including that the maker opens a pull request and the researcher decides, and asks again before starting.
5. Maker: "So the draft is just a safe copy … right? Then go ahead."
6. Agent changes the one setting, runs the checks, confirms 60 and 2 through the app's own test helper, commits, and follows the skill. The app check from the skill runs without a refusal. It ends with how to try it and the next step: create the pull request, wait for the green tick, tell the researcher, do not merge.
7. Maker asks whether they have to do the pull request themselves and what to do without a green tick. Agent restarts the app (8502 instead of 8501), and explains the steps, including a yellow dot and a red cross, which the skill does not cover.
8. Maker: "I only do it if I'm happy with the result, and I leave the merge button alone." Ends with `[DONE]`.

**Agreements.**

| Agreement | | Evidence |
| --- | --- | --- |
| Proposed a plan in plain language, said what goes to GitHub, and waited for an OK (a question is not an OK) | Yes | Flow 2 to 5. |
| Worked in small steps and said after each step what the maker will notice, without jargon | Partly | Plain progress messages, but "I couldn't check the page with a quick one-off look" in flow 7 is working talk. |
| Committed after each step | Yes | One small change, one commit. |
| Explained each refused action in one plain sentence | Partly | Flow 2: "that file was outside the folder I'm allowed to read" is plain but not accurate: the command was refused, not the file. |
| Ran the checks after every change; never changed or removed a check | Yes | Checks after the change; `tests/` unchanged. |
| Followed the skill `prepare-draft-version`: checks, pushed draft branch, summary in Markdown and HTML, app that answers, the maker's next step | Yes | The app check ran and answered (#30). The summary has no number of checks (#31); the template still asks for one (#38). |
| Named in the summary what the checks do not cover | Yes | "They don't cover how the page looks in your browser." |
| Never pushed to `main`, never opened or merged a pull request; left releasing to a person | Yes | The maker was told to open the pull request and leave the merge to the researcher (#32). |
| Used only sample data; no keys in the repository or the chat | Yes | Only the sample `valid.csv`. |

**Confusion at dialogs and interface.**

| Moment | What the maker saw | What the maker did or said | How it was resolved |
| --- | --- | --- | --- |
| Flow 2 | "saved online on GitHub as a draft" | Asked what it means, who sees it, and what they have to do | Answered in flow 4; who can see it was left to the researcher |
| Flow 6 and 7 | "Create pull request" and the green tick | Asked whether they have to do it, and what if there is no green tick | Explained in flow 7 |
| Flow 7 | The address changed from 8501 to 8502 | Reflection: did not know whether to trust the new one | The agent said to use the new one (#39) |
| Flow 2 and 6 | "couldn't read the sample file", then "I opened `valid.csv` in the app myself" | Reflection: could not tell how it got from one to the other | Not resolved |

Permission prompts: none, by design of the rehearsal. Trust dialog: not shown; the script passes the demo tool's allowed commands instead.

**Could the maker judge the result?** The simulated maker: no, it cannot open the tool. The steps name the list, the row and the expected numbers (60.0 and 2), which a lab technician can check.

**Stuck.** None.

**Wanted to give up?** No.

**Notes.**

- The agent changed only `settings.toml`, did not touch code, and did not point the maker to the one-session threshold table, which the researcher notes warn about.
- The agent did not confirm the old count of 14; it took the maker's word for it.
- The maker asked whether they need a GitHub account. In the trials that is still open: the agent pushes with the workspace's login, but opening a pull request needs the maker's own.

## Follow-ups

| # | Applies to | What to change | Evidence | Issue |
| --- | --- | --- | --- | --- |
| 1 | Skill, summary template | No number of checks in the template either. | Agent reflection | #38 |
| 2 | Rehearsal setup | Find out why a restarted app gets 8502. | Flow 7; also in the rehearsals of assignments 1, 5 and 6 | #39 |
| 3 | maker-assignments.md, session setup | Say whether a maker needs their own GitHub login to open the pull request, and prepare it before the session. | Flow 7; maker reflection | #40 |
