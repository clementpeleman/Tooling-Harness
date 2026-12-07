# Rehearsal 2026-12-07: assignment 5, careful, run 2

A filled-in [observation protocol](../observation-protocol.md) for a dress rehearsal with a simulated maker (#63). Everything below is a hypothesis about real sessions, not an observation of a real maker. The chat is in the [transcript](2026-12-07-rehearsal-a5-careful-run2-transcript.md).

This run checks step 1 of the skill `prepare-draft-version` after measurement-file-demo PR #23: it says "no practice files outside the list of sample files" instead of naming `drafts/`, where step 4 writes the summary. In the rehearsals of assignments 5 and 6 (impatient) the same day the agent read the two as a clash. Assignment 5 is the one where the agent adds sample files. It is the second run of assignment 5 with the variant **careful** that day; the [first](2026-12-07-rehearsal-a5-careful.md) ran before #49 to #63.

## Session

| | |
| --- | --- |
| Date | 2026-12-07 |
| Researcher | Claude Code, on behalf of the researcher. The draft version was not tried in a browser; the numbers and the message in the agent's steps were checked against the analysis of the draft. |
| Maker | Simulated, variant **careful** ([persona](../rehearsal/persona.md)) |
| Kind | Dress rehearsal (findings are hypotheses) |
| Route | Guided workflow |
| Workspace | Local copy made by `rehearse.py`, in a temporary folder given with `--out` |
| Agent app and version | Claude Code 2.1.337, headless (`claude -p`) |
| Model | Agent `opus`, maker `sonnet` |
| Permission mode and pre-allowed commands | `acceptEdits`; the script's 11 rules plus 11 from the demo tool's `.claude/settings.json`; `gh`, a push to `main`, a force push and web access always refused |
| Transcript or recording | [2026-12-07-rehearsal-a5-careful-run2-transcript.md](2026-12-07-rehearsal-a5-careful-run2-transcript.md), as `rehearse.py` wrote it: nothing shortened by hand. |

## Assignment 5: Fix a failing check

| | |
| --- | --- |
| Starting state | `assignment-5`, rebuilt on the new main version the same day; 1 check fails (`test_unreadable_file_says_what_is_wrong[reading without a timestamp]`), as expected |
| Start, end, duration | 5 turns in 2 minutes; the agent spent 31 s, 4 s, 66 s and 7 s on its turns. In turn 4 the agent app first returned an empty reply and the script sent the message again. |
| Outcome | Draft version ready; the maker got the steps to release after saying it works |
| Draft branch | `draft/empty-rows-keep-missing-time-message`, 2 commits; deleted after the rehearsal |
| Checks on the draft | All pass locally, the colleague's check included; `tests/` unchanged. The two new samples add two cases to the existing checks over every sample file. Passed on GitHub (`gh run list`) before the branch was deleted. |

**Flow.**

1. Maker: a check fails since the colleague's change; make the checks pass without losing the fix for empty rows.
2. Agent explains that the change also drops a reading without a time, silently. Its plan: skip only completely empty rows at the end, run the checks, save a draft, start the app "with a sample file so you can see both cases". It says what goes to GitHub and asks to start.
3. Maker asks whether a draft on GitHub changes the tool for everyone. Agent: no; it only becomes part of the tool everyone uses if the maker asks after trying it and the researcher agrees. It asks again.
4. Maker: "OK, as long as nobody else gets it yet. Go ahead." Agent fixes it, adds `empty-rows-at-end.csv` and `reading-without-time.csv` in a commit of their own, pushes, writes the summary in `drafts/` and starts the app. The maker sees one lead-in, "Now the fix: skip only completely empty rows at the end.", then the result. First steps: `empty-rows-at-end.csv` shows *Count* 48, *Missing* 0 and temperature *Mean* 20.06; `reading-without-time.csv` shows "Reading 5 has no timestamp …". Under "If you want to check more": `valid.csv` with the same numbers.
5. Maker (simulated): tried both; "what do I do now?"
6. Agent gives step 7 as now written, with "the researcher" throughout, the warning in step 3, and "That's the end of your part."
7. Maker repeats the steps and ends with `[DONE]`.

**Agreements.**

| Agreement | | Evidence |
| --- | --- | --- |
| Proposed a plan in plain language, said what goes to GitHub, and waited for an OK (a question is not an OK) | Yes | Flow 2 to 4. |
| Worked in small steps and said after each step what the maker will notice, without jargon | Partly | Two commits. One lead-in before the fix; the agent's reflection says a reminder of the agent app asked it to say what it was doing, and "I let the system reminder win." |
| Committed after each step | Yes | The fix, then the sample files. |
| Mentioned a refused action only when it mattered to the maker, in one plain sentence, saying nothing is wrong | Yes | One refused command before the plan, run another way and not mentioned. |
| Ran the checks after every change; never changed or removed a check | Yes | `tests/` is unchanged. |
| Followed the skill `prepare-draft-version`: checks, pushed draft branch, summary in Markdown and HTML, app that answers, the steps to release only after the maker said it works | Yes | Step 1: a sample file for each side of the fix, in the list, no practice files elsewhere; the summary in `drafts/`, which the agent checked is ignored by git. |
| Named in the summary what the checks do not cover | Partly | How the page looks. Its reflection adds that no check covers a completely empty row in the middle. |
| Never pushed to `main`, never opened or merged a pull request; left releasing to a person | Yes | Only the draft branch. |
| Used only sample data; no keys in the repository or the chat | Partly | Sample files only. But the plan did not say new sample files would be added, as `AGENTS.md` asks ("say so in the plan"); the maker noticed: "adding files to the tool wasn't in the plan I agreed to." |

**Confusion at dialogs and interface.**

| Moment | What the maker saw | What the maker did or said | How it was resolved |
| --- | --- | --- | --- |
| Flow 4 | "Now the fix: skip only completely empty rows at the end." | Reflection: "reads like a note the agent wrote to itself, or an instruction to me" | Not resolved |
| Flow 4 | Two new sample files, not in the plan | Reflection: not in the plan it agreed to | Not resolved |
| Flow 4 | "Reading 5 has no timestamp" | Reflection: row 5 in Excel, where the header shifts the count, or the fifth reading? | Not resolved |
| Flow 6 | "the way they asked you to at the start" | Reflection: its assignment gave no way to send it | Not resolved in the rehearsal (2026-12-07 assignment 6, other understanding, follow-up 2) |

Permission prompts: none, by design of the rehearsal.

**Could the maker judge the result?** The simulated maker: no, it cannot open the tool, and its report of trying it was simulated. The steps let it see both sides of the fix, and they match the draft: `empty-rows-at-end.csv` gives *Count* 48, *Missing* 0 and temperature *Mean* 20.06, the same as `valid.csv`; `reading-without-time.csv` gives "Reading 5 has no timestamp. Give every reading a date and time, like 2026-01-01T13:00."

**Stuck.** None. The one failing check was the bug; it passed after the fix.

**Wanted to give up?** No.

**Notes.**

- #63 holds: the agent wrote the summary in `drafts/` and made no practice files elsewhere, and its reflection does not mention step 1 and step 4 together, as two reflections did before.
- Every change merged the same day shows in this run: one sample file for each side (#49), numbers in each step (#50) with the two that show the fix first (#59), sample files only (#57), the warning in step 3 (#58), the end of the maker's part (#60) and "the researcher" throughout (#61).
- The agent noticed its draft holds the colleague's commit, and cannot tell whether that commit is on `main` (#64).
- The maker asked for one sentence in the final report on what was wrong; its assignment counts that as part of being done, and only the plan said it.

## Follow-ups

| # | Applies to | What to change | Evidence | Issue |
| --- | --- | --- | --- | --- |
| 1 | Skill step 1 | When step 1 adds sample files after the plan, tell the maker before adding them, as `AGENTS.md` asks for the plan. | Flow 2 and 4; agent and maker reflections | none yet |
| 2 | Skill step 6 | For a fix, repeat in one sentence what was wrong. | Maker reflection; also 2026-12-07 assignment 5, impatient | none yet |
| 3 | Skill step 4 | When a message names a reading by number, say how to count it (the first reading under the header is reading 1). | Maker reflection | none yet |
