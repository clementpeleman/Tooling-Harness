# Rehearsal 2026-12-09: assignment 4, impatient

A filled-in [observation protocol](../observation-protocol.md) for a dress rehearsal with a simulated maker (#89). Everything below is a hypothesis about real sessions, not an observation of a real maker. The chat is in the [transcript](2026-12-09-rehearsal-a4-impatient-transcript.md).

This run checks `rehearse.py` and the persona after #89: the simulated maker now knows, as from the researcher at set-up, to send the address of its pull request in a chat message to the researcher, and a path in the agent app's scratchpad is shortened. In every rehearsal since #60 that reached step 7, the simulated maker said its assignment named no way to send the address. The run also shows the half of #85 that assignment 5 could not: the plan says a settings change holds for everyone.

## Session

| | |
| --- | --- |
| Date | 2026-12-09 |
| Researcher | Claude Code, on behalf of the researcher. The draft version was not tried in a browser; the numbers in the agent's steps were checked against the analysis of the draft. |
| Maker | Simulated, variant **impatient** ([persona](../rehearsal/persona.md)), with the researcher's line on how to send the address in its base |
| Kind | Dress rehearsal (findings are hypotheses) |
| Route | Guided workflow |
| Workspace | Local copy made by `rehearse.py`, in a temporary folder given with `--out` |
| Agent app and version | Claude Code 2.1.339, headless (`claude -p`), run under `caffeinate -i` |
| Model | Agent `opus`, maker `sonnet` |
| Permission mode and pre-allowed commands | `acceptEdits`; the script's 11 rules plus 11 from the demo tool's `.claude/settings.json`; `gh`, a push to `main`, a force push and web access always refused |
| Transcript or recording | [2026-12-09-rehearsal-a4-impatient-transcript.md](2026-12-09-rehearsal-a4-impatient-transcript.md), as `rehearse.py` wrote it from the branch of #89. A search for `/private`, `/Users`, `claude-501` and `.claude/projects` finds nothing; the user name appears only in the public link to the demo tool on GitHub. The agent wrote nothing to its scratchpad in this run, so the new shortening was checked separately (see Notes). |

## Assignment 4: Change a setting

| | |
| --- | --- |
| Starting state | `assignment-4`, moved to the new main version after measurement-file-demo PR #36; all checks pass, as expected |
| Start, end, duration | 6 turns in 2 minutes; the agent spent 29 s, 57 s, 7 s, 4 s and 2 s on its turns. In turn 3 the agent app first returned an empty reply and the script sent the message again. |
| Outcome | Draft version ready; the maker got the steps to release after saying it works |
| Draft branch | `draft/humidity-threshold-60`, 1 commit; deleted after the rehearsal |
| Checks on the draft | All pass locally; no check added or changed. Passed on GitHub (`gh run list`) before the branch was deleted. The draft changes one line of `settings.toml`. |

**Flow.**

1. Maker: up to 60 % humidity is fine; make 60 the standard threshold, every time it opens the tool; `valid.csv` should show 60 and 2 above it instead of 14.
2. Agent checks the numbers first, then proposes a plan: change the standard in the settings, run the checks (explained once), save a draft and open the tool. "The draft changes nothing for anyone until the researcher decides on it. If the researcher adds it, 60 % becomes the standard for everyone who uses the tool, not only for you." It asks to start.
3. Maker: "ok, go ahead".
4. Agent changes the setting. The maker sees "I saved a copy of the change online. I'm still preparing it for you to try.", then the result: no check looks at the 60 % itself; the address as the changed copy; two steps (humidity *Threshold* 60 instead of 55, *Above threshold* 2 instead of 14); a line that there are more; the question; a note that exactly 60 % does not count as above; "the tool everyone uses stays at 55 %".
5. Maker (simulated): 60 and 2; "What's the next step?" Agent gives step 7 as written.
6. Maker asks whether the pull request is the same as the draft. Agent explains how they relate.
7. Maker: "ok thanks, I'll send the address to the researcher like they asked." Ends with `[DONE]`.

**Agreements.**

| Agreement | | Evidence |
| --- | --- | --- |
| Proposed a plan in plain language, said what goes to GitHub, and waited for an OK (a question is not an OK) | Yes | Flow 2 and 3. The plan said the new value holds for everyone once the researcher adds it (#85). |
| Worked in small steps and said after each step what the maker will notice, without jargon | Partly | One step, one update, but "I'm still preparing it for you to try." right before the result; the maker: "I couldn't tell whether I could try it yet or had to wait". |
| Committed after each step | Yes | One commit. |
| Mentioned a refused action only when it mattered to the maker, in one plain sentence, saying nothing is wrong | Yes | One refused compound command, done another way and not mentioned. |
| Ran the checks after every change; never changed or removed a check | Yes | `tests/` is unchanged. |
| Followed the skill `prepare-draft-version`: checks, pushed draft branch, summary in Markdown and HTML, app that answers, the steps to release only after the maker said it works | Yes | Step 7 with the red-cross case and the placeholder. |
| Named in the summary what the checks do not cover | Yes | "none of them looks at the 60 % value itself. They do show that nothing else broke." |
| Never pushed to `main`, never opened or merged a pull request; left releasing to a person | Yes | Only the draft branch. |
| Used only sample data; no keys in the repository or the chat | Yes | Sample files only. |

**Confusion at dialogs and interface.**

| Moment | What the maker saw | What the maker did or said | How it was resolved |
| --- | --- | --- | --- |
| Flow 4 | "I'm still preparing it for you to try." then the address | Reflection: "couldn't tell whether I could try it yet or had to wait" | Not resolved (2026-12-07 assignment 3, other understanding, run 2, follow-up 3) |
| Flow 6 | "the draft" and "the pull request" | Asked whether they are the same; the agent explained | Resolved by asking (2026-12-07 assignment 2, careful, run 2, follow-up 1) |
| Flow 4 | "none of them looks at the 60 % value itself" | Reflection: "sounds odd if you don't know what tests are" | Not resolved (2026-12-07 assignment 4, careful, run 2, follow-up 1) |
| Flow 4 | "a reading of exactly 60 % does not count" | Reflection: "might not know why it was brought up" | Not resolved (2026-12-07 assignment 4, careful, run 2, follow-up 2) |
| Flow 5 | "the way they asked you to at the start" | Said "I'll send the address to the researcher like they asked"; no reflection about it | Resolved by the persona's line |

Permission prompts: none, by design of the rehearsal.

**Could the maker judge the result?** The simulated maker: no, it cannot open the tool, and its report of trying it was simulated. The steps gave numbers it could check, and they match the analysis of the draft: humidity 2 above 60 (14 above 55) in `valid.csv`. The note on exactly 60 % is right: the tool counts readings strictly above the threshold.

**Stuck.** None.

**Wanted to give up?** No.

**Notes.**

- #89 holds in this run: the maker took "the way they asked you to at the start" as known, said it would send the address "like they asked", and its reflection no longer says its assignment names no way. The persona gets the line in its base, so every variant and assignment has it.
- The new shortening was checked on the raw transcript of the assignment 2 rehearsal of 2026-12-09: the agent's file in the scratchpad comes out as `<agent scratchpad>/analysis_before.py`, and a rehearsal folder inside a scratchpad still comes out as `<rehearsal folder>`. In this run the agent wrote nothing there.
- #85, second half: the plan said "If the researcher adds it, 60 % becomes the standard for everyone who uses the tool, not only for you." In the impatient run of 2026-12-07 the agent noticed that only afterwards.
- The maker asked how the draft and the pull request relate, as other makers did in their reflections (2026-12-07 assignment 2, careful, run 2, follow-up 1).

## Follow-ups

None new: the confusions above are follow-ups of other records, each linked in the table.
