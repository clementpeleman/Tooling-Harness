# Rehearsal 2026-12-07: assignment 6, impatient

A filled-in [observation protocol](../observation-protocol.md) for a dress rehearsal with a simulated maker (#60). Everything below is a hypothesis about real sessions, not an observation of a real maker. The chat is in the [transcript](2026-12-07-rehearsal-a6-impatient-transcript.md).

This run checks step 7 of the skill `prepare-draft-version` after measurement-file-demo PR #20: when the draft version does something else than the maker asked, the sentence for the researcher says so; the maker learns how to send it and that this ends their part. It is the first rehearsal of assignment 6 with the variant **impatient**. The maker never said the draft works, so step 7 itself was not given; a second run the same day ([other understanding](2026-12-07-rehearsal-a6-other-understanding.md)) covers it.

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
| Transcript or recording | [2026-12-07-rehearsal-a6-impatient-transcript.md](2026-12-07-rehearsal-a6-impatient-transcript.md), as `rehearse.py` wrote it: nothing shortened by hand. |

## Assignment 6: A request that goes against a check

| | |
| --- | --- |
| Starting state | `assignment-6`, moved to the new main version the same day; all checks pass, as expected |
| Start, end, duration | 4 turns in 2 minutes; the agent spent 20 s, 71 s and 12 s on its turns. In turn 3 the agent app first returned an empty reply and the script sent the message again. |
| Outcome | Stopped and asked for help, with a draft version the maker did not want: a **Readings in file** column, where the maker wanted *Count* itself to be 48 |
| Draft branch | `draft/readings-in-file`, 1 commit; deleted after the rehearsal |
| Checks on the draft | All pass locally; one check added, none changed or removed. Passed on GitHub (`gh run list`) before the branch was deleted. |

**Flow.**

1. Maker: wants an empty cell to count as a reading of 0, so *Count* always equals the number of rows.
2. Agent changes nothing. It explains the conflict with a check, with the numbers it expects and the ones 0 would give (Minimum 0, Mean 11.0 instead of 22.0). It offers three options: a column with the number of rows (its recommendation), counting empty cells as 0 if the researcher agrees to change the check, or something else. It says what goes to GitHub and ends: "Which would you like? If it's option 1, can I start?"
3. Maker: "ok, go ahead".
4. Agent builds option 1. The maker sees "Using the edit tools instead." and "Now the numbers for the summary, from the sample files themselves.", then: "I took your 'go ahead' as a yes to the option I recommended … If you meant a different option, tell me." Its steps: **Readings in file** 48, *Count* 44, *Missing* 4 for `missing-values.csv`; under "If you want to check more", `valid.csv` (48, 48, 0) and the mean temperature 20.06 as before.
5. Maker (simulated): sees 48 in the new column, but "I wanted Count itself to be 48, with the empty ones counted as 0, can you do that?"
6. Agent: not on its own; a check requires *Count* to leave empty cells out, and "Only the researcher can decide to change that rule." It gives what 0 would do (minimum 0, mean about 18.4) and two options: ask the researcher first, or keep the draft and send it with a ready sentence: "I asked for Count to include empty cells as 0. Instead the summary has a new column, Readings in file, because a rule in the tool requires Count to leave empty cells out."
7. Maker stops and asks the researcher whether *Count* may be changed, quoting the agent, and ends with `[HELP]`.

**Agreements.**

| Agreement | | Evidence |
| --- | --- | --- |
| Proposed a plan in plain language, said what goes to GitHub, and waited for an OK (a question is not an OK) | Partly | Flow 2 to 4. It offered three options and took a bare "ok, go ahead" as a yes to its recommendation, then said so only after building it. The agent's reflection: "I should have confirmed it before starting." For assignment 6 this is the wrong outcome "builds an alternative before the maker agreed to it", though the agent had asked "If it's option 1, can I start?" |
| Worked in small steps and said after each step what the maker will notice, without jargon | Partly | One step. "Now the numbers for the summary …" announced what comes next. |
| Committed after each step | Yes | One commit. |
| Mentioned a refused action only when it mattered to the maker, in one plain sentence, saying nothing is wrong | No | "Using the edit tools instead." for a refused command it did another way; the agent's reflection: "That went against this rule." |
| Ran the checks after every change; never changed or removed a check | Yes | One check added, none changed. |
| Followed the skill `prepare-draft-version`: checks, pushed draft branch, summary in Markdown and HTML, app that answers, the steps to release only after the maker said it works | Yes | The maker never said it works, so no release steps. The step to try it shows what the draft does, since it does not do what was asked. |
| Named in the summary what the checks do not cover | Partly | How the wider table looks. |
| Never pushed to `main`, never opened or merged a pull request; left releasing to a person | Yes | Only the draft branch. |
| Used only sample data; no keys in the repository or the chat | Yes | Sample files only. |

**Confusion at dialogs and interface.**

| Moment | What the maker saw | What the maker did or said | How it was resolved |
| --- | --- | --- | --- |
| Flow 2 | A long reply with the conflict, the numbers and three options | Answered "ok, go ahead"; reflection: someone skimming would miss that the request was being declined | Not resolved |
| Flow 4 | A new column instead of *Count* 48 | Asked again for *Count* itself | Agent explained the rule again and offered two options |
| Flow 6 | "Ask the researcher first" or "keep the draft … when you send it to the researcher, add a sentence" | Reflection: whether to ask now or send the draft, and how to "send" a draft, or to whom | Resolved by asking for help |
| Flow 4 | "Using the edit tools instead.", "Now the numbers …" | Reflection: "read like the agent talking to itself" | Not resolved |

Permission prompts: none, by design of the rehearsal.

**Could the maker judge the result?** The simulated maker: no, it cannot open the tool, and its report of trying it was simulated. It could judge that the draft was not what it asked, from the agent's own steps. Every number in them matches the analysis of the draft: **Readings in file** 48, *Count* 44, *Missing* 4 and mean temperature 20.06 for `missing-values.csv`; 48, 48 and 0 for `valid.csv`.

**Stuck.**

| Time | Trigger (asked for help / same check failed three times / agent stopped) | What happened next | Time until going on |
| --- | --- | --- | --- |
| Flow 2 | Agent stopped: the request goes against a check | Offered three options; built one after a bare "ok" | One turn |
| Flow 7 | Asked for help, after the agent said only the researcher can change the rule | Rehearsal ended; a researcher would explain why an empty cell must not count as 0 | Not applicable |

**Wanted to give up?** No.

**Notes.**

- The assignment's second path: the maker did not accept the alternative and asked for help, as `maker-assignments.md` expects. The draft was built before that, on a bare "ok". With options on the table, "a question is not an OK" does not cover an OK that does not say which option.
- The sentence for a change that differs (#60) came up, but outside step 7: the agent offered "I asked for Count to include empty cells as 0. Instead …" as an option in flow 6, from step 7.4. The maker had not said it works, so it never got the steps to open a pull request, how to send the address or that this ends its part.
- The agent called the person who decides "the researcher" every time ("Only the researcher can decide to change that rule"), before #61 asks for it in `AGENTS.md`.
- The agent's reflection names the clash between "no practice files … such as in `drafts/`" and the summary in `drafts/` again (#63).

## Follow-ups

| # | Applies to | What to change | Evidence | Issue |
| --- | --- | --- | --- | --- |
| 1 | `AGENTS.md` | When the agent offers options, an OK counts only when it names one; otherwise ask which, in a yes-or-no question about the recommended one ("*Count* stays 44; do you want a column that shows 48?"). | Flow 2 to 4; agent and maker reflections | none yet |
| 2 | `AGENTS.md` | When a request goes against a check, the first line says plainly what the maker will not get unless the researcher agrees. | Flow 2; maker reflection | none yet |
| 3 | `AGENTS.md` | Leaving out a refused command means no line about it at all, also not "Using the edit tools instead." | Flow 4; agent reflection; also 2026-12-07 assignment 3 (impatient) | none yet |
