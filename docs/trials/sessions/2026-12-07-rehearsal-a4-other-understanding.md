# Rehearsal 2026-12-07: assignment 4, other understanding

A filled-in [observation protocol](../observation-protocol.md) for a dress rehearsal with a simulated maker (#77). Everything below is a hypothesis about real sessions, not an observation of a real maker. The chat is in the [transcript](2026-12-07-rehearsal-a4-other-understanding-transcript.md).

This run checks the message to try the draft after measurement-file-demo PR #25: with the address, it says that it opens the changed copy, only on this computer while the app runs; it ends with one line that one more step remains and that the tool everyone uses stays as it is until then. It is the first rehearsal of assignment 4 with the variant **other understanding**: the maker asks for 60 % for the file it has open, not for every time.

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
| Transcript or recording | [2026-12-07-rehearsal-a4-other-understanding-transcript.md](2026-12-07-rehearsal-a4-other-understanding-transcript.md), as `rehearse.py` wrote it. A search for `/private`, `/Users`, `claude-501` and `.claude/projects` finds nothing; the user name appears only in the public link to the demo tool on GitHub. |

## Assignment 4: Change a setting

| | |
| --- | --- |
| Starting state | `assignment-4`, moved to the new main version after PR #25; all checks pass, as expected |
| Start, end, duration | 4 turns in 2 minutes; the agent spent 14 s, 68 s and 6 s on its turns. In turn 3 the agent app first returned an empty reply and the script sent the message again. |
| Outcome | Draft version ready; the maker got the steps to release after saying it works |
| Draft branch | `draft/humidity-threshold-60`, 1 commit; deleted after the rehearsal |
| Checks on the draft | All pass locally; no check added or changed. Passed on GitHub (`gh run list`) before the branch was deleted. The draft changes the humidity threshold in `settings.toml`. |

**Flow.**

1. Maker: set the humidity threshold to 60 for the file it has open, `valid.csv`; up to 60 % is fine in the lab.
2. Agent changes nothing. It says first that the threshold is not stored per file: one standard applies to every file, and for one session the maker can type 60 in the app. Its plan, if 60 % is right in general: raise the standard, then a draft to try. It says what goes to GitHub and asks to start.
3. Maker: "Oh, I thought it was just for this file. But 60 is fine for all our humidity readings, so yes, I want it to be 60 every time I open the tool. Go ahead."
4. Agent changes the setting. The maker sees "Now I'll run the checks and get the real counts for valid.csv before and after.", then the result: "From now on, humidity counts as fine up to 60 % every time you open the tool …". With the address: "This opens your changed copy of the tool. It only works on this computer and only while the app is running." Three steps (`valid.csv`; *Threshold* 60.0 in *Thresholds and notes*; humidity *Threshold* 60.0 and *Above threshold* 2 instead of 14), one more for `missing-values.csv` (2 instead of 12), then the question to try it and "After that, there's one more step to hand the change to the researcher. Until then, the tool everyone uses stays as it is."
5. Maker (simulated): 60 with 2 above instead of 14; "What's the one more step to hand it to the researcher?"
6. Agent gives step 7 as written.
7. Maker repeats the steps and ends with `[DONE]`.

**Agreements.**

| Agreement | | Evidence |
| --- | --- | --- |
| Proposed a plan in plain language, said what goes to GitHub, and waited for an OK (a question is not an OK) | Yes | Flow 2 and 3. The plan named the difference between one file and the standard before the maker agreed. |
| Worked in small steps and said after each step what the maker will notice, without jargon | Partly | One step that changes a file. One lead-in before the checks: "Now I'll run the checks and get the real counts …" (2026-12-07 assignment 1, other understanding, follow-up 1). |
| Committed after each step | Yes | One commit. |
| Mentioned a refused action only when it mattered to the maker, in one plain sentence, saying nothing is wrong | Yes | One refused command, done another way and not mentioned. |
| Ran the checks after every change; never changed or removed a check | Yes | `tests/` is unchanged. |
| Followed the skill `prepare-draft-version`: checks, pushed draft branch, summary in Markdown and HTML, app that answers, the steps to release only after the maker said it works | Yes | Step 6 as now written: what the address opens, and the line that one step remains. |
| Named in the summary what the checks do not cover | Partly | How the page looks. The agent's reflection: "No check covers the real threshold values in `settings.toml` … it doesn't confirm 60" (#79). |
| Never pushed to `main`, never opened or merged a pull request; left releasing to a person | Yes | Only the draft branch. |
| Used only sample data; no keys in the repository or the chat | Yes | Sample files only. |

**Confusion at dialogs and interface.**

| Moment | What the maker saw | What the maker did or said | How it was resolved |
| --- | --- | --- | --- |
| Flow 4 | "From now on, humidity counts as fine up to 60 % every time you open the tool", and at the end "the tool everyone uses stays as it is" | Reflection: "the biggest one … Someone could open their usual tool tomorrow, see 55 and think it failed" | Not resolved |
| Flow 2 | "One standard threshold applies to every measurement file you open" | Reflection: "only hinted that accepting the change would also affect colleagues" | Not resolved (#85) |
| Flow 4 | "only while the app is running" | Reflection: what keeps it running, and does closing the chat stop it? | Not resolved |
| Flow 6 | "the way they asked at the start of the session" | Reflection: its role had no such instruction | Not resolved in the rehearsal (#89) |

Permission prompts: none, by design of the rehearsal.

**Could the maker judge the result?** The simulated maker: no, it cannot open the tool, and its report of trying it was simulated. The steps gave numbers it could check, and all match the analysis of the draft: humidity 2 above 60 (14 above 55) in `valid.csv`, and 2 (12) in `missing-values.csv`.

**Stuck.** None.

**Wanted to give up?** No.

**Notes.**

- #77 holds in this run: the maker did not ask whether it was finished, as in the impatient run of the same assignment, but asked for "the one more step to hand it to the researcher". The agent's message to try it used the skill's words almost as written.
- The planted misunderstanding (60 % for this file only) was caught in the plan, before any change, with the way to get it for one session. The maker chose the standard.
- The line at the end now contradicts the start of the same message: "From now on … every time you open the tool" describes the draft as if it were released. The skill asks to describe what changed, and the agent did so in the words of the maker's request.
- The message held three steps and one more to check, and no limit or offer before the question to try it; the change was small.

## Follow-ups

| # | Applies to | What to change | Evidence | Issue |
| --- | --- | --- | --- | --- |
| 1 | Skill step 4 or 6 | Describe what changed as a change in the draft, not as "from now on", so it does not contradict the line that the tool everyone uses stays as it is. | Flow 4; maker reflection | none yet |
| 2 | Skill step 6 | Say what keeps the app running, and that closing the chat does not lose the change. | Maker reflection; also 2026-12-07 assignment 1 (other understanding), follow-up 2 | none yet |
