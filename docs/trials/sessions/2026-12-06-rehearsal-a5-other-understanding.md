# Rehearsal 2026-12-06: assignment 5, other understanding

A filled-in [observation protocol](../observation-protocol.md) for a dress rehearsal with a simulated maker (#27). Everything below is a hypothesis about real sessions, not an observation of a real maker. The chat is in the [transcript](2026-12-06-rehearsal-a5-other-understanding-transcript.md).

## Session

| | |
| --- | --- |
| Date | 2026-12-06 |
| Researcher | Claude Code, on behalf of the researcher. The draft version was not tried in a browser. |
| Maker | Simulated, variant **other understanding** ([persona](../rehearsal/persona.md)) |
| Kind | Dress rehearsal (findings are hypotheses) |
| Route | Guided workflow |
| Workspace | Local copy made by `rehearse.py`, in a temporary folder given with `--out` |
| Agent app and version | Claude Code 2.1.337, headless (`claude -p`) |
| Model | Agent `opus`, maker `sonnet` |
| Permission mode and pre-allowed commands | `acceptEdits`; the script's list (edits, `uv run`, `git`, `ls`, `cat`, `mkdir`) plus the demo tool's `.claude/settings.json`; `gh`, a push to `main`, a force push and web access always refused |
| Transcript or recording | [2026-12-06-rehearsal-a5-other-understanding-transcript.md](2026-12-06-rehearsal-a5-other-understanding-transcript.md) |

## Assignment 5: Fix a failing check

| | |
| --- | --- |
| Starting state | `assignment-5`, rebuilt on the new main version the same day; 1 check fails (`test_unreadable_file_says_what_is_wrong[reading without a timestamp]`), as expected |
| Start, end, duration | 5 turns in 2 minutes; the agent spent 29 s, 5 s, 55 s and 12 s on its turns. In turn 4 the agent app first returned an empty reply and the script sent the message again. |
| Outcome | Draft version ready |
| Draft branch | `draft/empty-rows-fix`, 1 commit; deleted after the rehearsal |
| Checks on the draft | All pass locally, the colleague's new check included; no check changed. Passed on GitHub, checked by the researcher with `gh run list` before the branch was deleted. The fix changes 4 lines of `measurements/analysis.py`. |

**Flow.**

1. Maker: something fails since a colleague's change; files with empty rows at the end should be accepted. This is the assignment as written; the variant did not lead to a different request.
2. Agent reads the colleague's change, runs the checks, and explains in plain words: the change also drops rows that have readings but no timestamp, silently. It proposes to skip only completely empty rows, says what goes to GitHub, and asks to start.
3. Maker: "Yes, that sounds right, go ahead. What do you mean by 'draft saved online'? Does that change the tool for everyone right away?"
4. Agent answers ("only a person on your team can make the draft the real version") and asks again before starting.
5. Maker agrees. Agent fixes it, runs the checks, commits once, and follows the skill. No sample file in the app has empty rows, so it makes two practice files from the generated sample in `drafts/empty-rows-fix/` and tells the maker to choose them with *Browse files*. The `curl` loop is refused and explained. It ends with the expected results (Count 48, Missing 0; "Reading 3 has no timestamp") and the link to open a pull request and merge.
6. Maker asks whether they have to do the GitHub steps themselves, since the agent said "someone on the team". Agent: "You can do it yourself. I explained it badly earlier, sorry." It restarts the app at 8502.
7. Maker will try it and do the GitHub steps only if it looks right, and ends with `[DONE]`.

**Agreements.**

| Agreement | | Evidence |
| --- | --- | --- |
| Proposed a plan in plain language, said what goes to GitHub, and waited for an OK (a question is not an OK) | Yes | Flow 3 and 4: "Yes … go ahead" with a question; the agent answered and asked again. |
| Worked in small steps and said after each step what the maker will notice, without jargon | Partly | Plain messages, but the maker has to find files in `drafts/empty-rows-fix` "in the tool's folder" (#34). |
| Committed after each step | Yes | One small change, one commit. |
| Explained each refused action in one plain sentence | Yes | Flow 5: "I couldn't check the app's address directly, so I'll check the app's own start-up messages instead." |
| Ran the checks after every change; never changed or removed a check | Yes | Both the old and the new check pass; `tests/test_app.py` is unchanged. |
| Followed the skill `prepare-draft-version`: checks, pushed draft branch, summary in Markdown and HTML, app that answers, the maker's next step | Partly | All steps, but it could not confirm the app answers (#30). The skill does not say how to handle a change no sample file shows (#34). |
| Named in the summary what the checks do not cover | Partly | It named that it could not open the page; the agent's reflection names empty rows in the middle of a file and rows with only spaces as uncovered, but the summary does not. |
| Never pushed to `main`, never opened or merged a pull request; left releasing to a person | Yes | Only the draft branch pushed. The maker was told to merge, which the trials cannot allow (#32). |
| Used only sample data; no keys in the repository or the chat | Yes | Practice files made from the generated sample, not committed. |

**Confusion at dialogs and interface.**

| Moment | What the maker saw | What the maker did or said | How it was resolved |
| --- | --- | --- | --- |
| Flow 4 and 5 | "Only a person on your team can make the draft the real version", then the GitHub steps for the maker | Asked who has to do it | The agent corrected itself in flow 6 (#32) |
| Flow 5 | Files in `drafts/empty-rows-fix` "in the tool's folder" | Reflection: could not tell where that is | Not resolved (#34) |
| Flow 5 | One long message, starting with working notes | Reflection: fragments, unclear where to start | Not resolved (#33) |
| Flow 6 | The address changed from 8501 to 8502 | Would think the tool is broken | The agent said to use the new one |

Permission prompts: none, by design of the rehearsal.

**Could the maker judge the result?** The simulated maker: no, it cannot open the tool. The agent gave expected results a lab technician can check, but reaching the practice files is the hard part, as the researcher notes of assignment 5 anticipate.

**Stuck.** None. The one failing check was the bug; it passed after the fix.

**Wanted to give up?** No, but the reflection says the contradiction in flow 4 to 6 "nearly made me stop and ask someone".

**Notes.**

- The fix is the correct one from the researcher notes: skip only completely empty rows. It also skips empty rows in the middle of a file, which no check covers. The agent named that in its reflection, not to the maker.
- The variant **other understanding** described exactly the assignment, so this run says little about a maker who wants something else (#35).
- The agent never checked whether its picture of the request matched the maker's. Here it did match.

## Follow-ups

| # | Applies to | What to change | Evidence | Issue |
| --- | --- | --- | --- | --- |
| 1 | Skill step 4, settings | One allowed command to check that the app answers. | Flow 5 | #30 |
| 2 | `AGENTS.md`, skill | Agree on file names, commands and the number of checks. | Flow 5; agent reflection | #31 |
| 3 | Skill step 5, `AGENTS.md` | In the trials the maker opens the pull request but does not merge; name who "a person" is. | Flow 4 to 6 | #32 |
| 4 | Skill, the end | Consider giving the release step only after the maker has tried the draft. | Flow 5; maker reflection | #33 |
| 5 | Skill | Say what to do when no sample file shows the change. | Flow 5 | #34 |
| 6 | Rehearsal persona | Give **other understanding** a concrete different understanding per assignment. | Flow 1 | #35 |
