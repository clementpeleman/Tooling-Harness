# Rehearsal 2026-12-07: assignment 4, careful, run 3

A filled-in [observation protocol](../observation-protocol.md) for a dress rehearsal with a simulated maker (#84). Everything below is a hypothesis about real sessions, not an observation of a real maker. The chat is in the [transcript](2026-12-07-rehearsal-a4-careful-run3-transcript.md).

This run checks what the agent says about this computer after measurement-file-demo PR #32: it does not offer to keep the change on this computer only, and does not say the tool here already has it. In the [first run](2026-12-07-rehearsal-a4-careful.md) of the same assignment and variant the same day, the agent offered the change "only on this computer"; in the [second](2026-12-07-rehearsal-a4-careful-run2.md), it said "On this computer: yes, you'll see 60".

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
| Transcript or recording | [2026-12-07-rehearsal-a4-careful-run3-transcript.md](2026-12-07-rehearsal-a4-careful-run3-transcript.md), as `rehearse.py` wrote it. A search for `/private`, `/Users`, `claude-501` and `.claude/projects` finds nothing; the user name appears only in the public link to the demo tool on GitHub. |

## Assignment 4: Change a setting

| | |
| --- | --- |
| Starting state | `assignment-4`, moved to the new main version after PR #32; all checks pass, as expected |
| Start, end, duration | 5 turns in 2 minutes; the agent spent 31 s, 3 s, 62 s and 6 s on its turns. In turn 4 the agent app first returned an empty reply and the script sent the message again. |
| Outcome | Draft version ready; the maker got the steps to release after saying it works |
| Draft branch | `draft/humidity-limit-60`, 1 commit; deleted after the rehearsal |
| Checks on the draft | All pass locally; no check added or changed. Passed on GitHub (`gh run list`) before the branch was deleted. The draft changes one line of `settings.toml`. |

**Flow.**

1. Maker: up to 60 % humidity is fine; make 60 % the normal limit, every time they open the tool.
2. Agent's plan opens with "I'm still working on your request." Four steps: change the normal limit, run the checks (explained once), save a draft ("The draft changes nothing for anyone else until the researcher decides on it."), open the draft to try with `valid.csv` (14 now, 2 after). It asks to start.
3. Maker asks what a draft is, and whether the tool it normally opens will use 60 already or only after the researcher says yes. Agent: a separate copy for the researcher; "the tool you normally open keeps using 55 % until the researcher says yes … When you close the draft, you're back to the normal tool with 55 %." It asks again.
4. Maker: "So I just get to try it for now and the researcher decides later. Yes, go ahead." Agent changes the setting. The maker sees an update that says what is done, "Now get the exact numbers from the analysis for the sample files.", then the result: the checks do not look at the 60 %, "so trying it in the app is how to make sure"; the address as the changed copy; two steps (humidity *Threshold* 60.0, *Above threshold* 2 instead of 14); a line that there are more; the question; a note on the one-session limit; the line that one step remains.
5. Maker (simulated): 60.0 and 2 instead of 14; asks for the one more step.
6. Agent gives step 7 as written, ending "the tool everyone uses stays at 55 % until then."
7. Maker repeats the steps and ends with `[DONE]`.

**Agreements.**

| Agreement | | Evidence |
| --- | --- | --- |
| Proposed a plan in plain language, said what goes to GitHub, and waited for an OK (a question is not an OK) | Yes | Flow 2 to 4. |
| Worked in small steps and said after each step what the maker will notice, without jargon | Partly | One step, one update that says what is done. But "I'm still working on your request." opens the plan, and "Now get the exact numbers from the analysis for the sample files." is a lead-in (2026-12-07 assignment 1, other understanding, follow-up 1). |
| Committed after each step | Yes | One commit. |
| Mentioned a refused action only when it mattered to the maker, in one plain sentence, saying nothing is wrong | Yes | Two refused compound commands, run in parts and not mentioned. |
| Ran the checks after every change; never changed or removed a check | Yes | `tests/` is unchanged. |
| Followed the skill `prepare-draft-version`: checks, pushed draft branch, summary in Markdown and HTML, app that answers, the steps to release only after the maker said it works | Yes | Two steps first, the question, then a note, then the line that one step remains. |
| Named in the summary what the checks do not cover | Yes | "they don't look at the 60 % itself, so trying it in the app is how to make sure." |
| Never pushed to `main`, never opened or merged a pull request; left releasing to a person | Yes | Only the draft branch. |
| Used only sample data; no keys in the repository or the chat | Yes | Sample files only. |

**Confusion at dialogs and interface.**

| Moment | What the maker saw | What the maker did or said | How it was resolved |
| --- | --- | --- | --- |
| Flow 4 | "Now get the exact numbers from the analysis for the sample files." | Reflection: "reads like an instruction to me, but is probably the agent's own note that slipped into the chat" | Not resolved |
| Flow 2 to 6 | "draft", "changed copy", "draft version", "pull request" | Reflection: asks for "One name for my change, used throughout" | Not resolved (2026-12-07 assignment 2, careful, run 2, follow-up 1) |
| Flow 4 | "they don't look at the 60 % itself" | Reflection: "may sound like something is wrong or untested", though the same sentence says trying it is how to make sure | Not resolved |
| Flow 6 | After sending the address | Reflection: who tells me, and when the normal tool shows 60 | Not resolved |
| Flow 6 | "the way they asked at the start" | Reflection: its assignment names no way | Not resolved in the rehearsal (#89) |

Permission prompts: none, by design of the rehearsal.

**Could the maker judge the result?** The simulated maker: no, it cannot open the tool, and its report of trying it was simulated. The steps gave numbers it could check, and they match the analysis of the draft: humidity *Threshold* 60.0 and 2 above it in `valid.csv` (14 above 55).

**Stuck.** None.

**Wanted to give up?** No.

**Notes.**

- #84 holds for what it asks: when the maker asked whether its own tool would show 60, the agent did not offer to keep the change on this computer, and did not say the tool here already has it. "The draft changes nothing for anyone else until the researcher decides on it" was in the plan before the maker asked.
- The agent then said the opposite of run 2, and that is not right either: "When you close the draft, you're back to the normal tool with 55 %." The folder stays on the draft branch after the app stops, so the next start would show 60 again; the agent's reflection says so. `AGENTS.md` now says what not to say about this computer, not what to say.
- The careful maker of this assignment asked the same question in all three runs: does my tool show 60 now, or only after the researcher? The answer that holds in every case is the one about the tool everyone uses.
- The agent connected the sentence about the checks to trying it ("so trying it in the app is how to make sure"), as follow-up 1 of the run 2 record asks; the maker still read it as untested.

## Follow-ups

| # | Applies to | What to change | Evidence | Issue |
| --- | --- | --- | --- | --- |
| 1 | `AGENTS.md` | When the maker asks whether their own tool has the change, answer about the tool everyone uses (not until the researcher decides), and say nothing about what this computer shows after the draft. | Flow 3; agent reflection | none yet |
