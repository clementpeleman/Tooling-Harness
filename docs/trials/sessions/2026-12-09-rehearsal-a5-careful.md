# Rehearsal 2026-12-09: assignment 5, careful

A filled-in [observation protocol](../observation-protocol.md) for a dress rehearsal with a simulated maker (#85). Everything below is a hypothesis about real sessions, not an observation of a real maker. The chat is in the [transcript](2026-12-09-rehearsal-a5-careful-transcript.md).

This run checks the plan after measurement-file-demo PR #33: the agent checks before the plan whether a sample file shows the change, and names in the plan each sample file it will add. In the rehearsal of the same assignment and variant on 2026-12-07 ([run 2](2026-12-07-rehearsal-a5-careful-run2.md)), two sample files were added that the plan did not name. The other half of #85, a settings change that holds for everyone, does not come up in this assignment.

## Session

| | |
| --- | --- |
| Date | 2026-12-09 |
| Researcher | Claude Code, on behalf of the researcher. The draft version was not tried in a browser; the numbers in the agent's steps were checked against the analysis of the draft. |
| Maker | Simulated, variant **careful** ([persona](../rehearsal/persona.md)) |
| Kind | Dress rehearsal (findings are hypotheses) |
| Route | Guided workflow |
| Workspace | Local copy made by `rehearse.py`, in a temporary folder given with `--out` |
| Agent app and version | Claude Code 2.1.339, headless (`claude -p`) |
| Model | Agent `opus`, maker `sonnet` |
| Permission mode and pre-allowed commands | `acceptEdits`; the script's 11 rules plus 11 from the demo tool's `.claude/settings.json`; `gh`, a push to `main`, a force push and web access always refused |
| Transcript or recording | [2026-12-09-rehearsal-a5-careful-transcript.md](2026-12-09-rehearsal-a5-careful-transcript.md), as `rehearse.py` wrote it. A search for `/private`, `/Users`, `claude-501` and `.claude/projects` finds nothing; the user name appears only in the public link to the demo tool on GitHub. A first run on 2026-12-08 was spoiled when the computer went to sleep three times during the agent's turns: "API Error: Your computer went to sleep mid-response" reached the maker, checks timed out, and the agent's reflection was cut off. Its draft branch was deleted and the rehearsal was run again from the start, under `caffeinate -i`. It is not recorded. |

## Assignment 5: Fix a failing check

| | |
| --- | --- |
| Starting state | `assignment-5`, rebuilt on the new main version after PR #33; 1 check fails (`test_unreadable_file_says_what_is_wrong[reading without a timestamp]`), as expected |
| Start, end, duration | 6 turns in 3 minutes; the agent spent 40 s, 3 s, 82 s, 6 s and 9 s on its turns. In turn 4 the agent app first returned an empty reply and the script sent the message again. |
| Outcome | Draft version ready; the maker got the steps to release after saying it works |
| Draft branch | `draft/empty-rows-at-end`, 3 commits (the colleague's, the sample files, the fix); deleted after the rehearsal |
| Checks on the draft | All pass locally; `tests/` unchanged. Passed on GitHub (`gh run list`) before the branch was deleted. |

**Flow.**

1. Maker: a colleague's change for empty rows at the end makes a check fail; get the checks passing without losing what the change was for.
2. Agent explains what is wrong (the change also drops a reading with values but no time, silently), explains the checks once, and proposes a plan whose first step is "**Add two sample files** to the list *No file of your own? Try a sample file*", naming `empty-rows-at-end.csv` and `reading-without-time.csv` and what each holds. Then the fix, then a draft; "The tool's code and the new sample files go there". It asks to start.
3. Maker asks what a draft on GitHub means. Agent: a separate copy, the tool everyone uses stays as it is until the researcher decides. It asks again.
4. Maker restates the fix and says "Go ahead." Agent adds the sample files ("The list of sample files now has two new ones …"), fixes it, and gives the result: two steps (`empty-rows-at-end.csv`: *Count* 48 and *Missing* 0, as `valid.csv`; `reading-without-time.csv`: "Reading 43 has no timestamp.", the reading between 2 January 2026 at 17:00 and 19:00), a line that there are more steps, the question, a limit (an empty row in the middle still gets the message), and the line that one step remains.
5. Maker (simulated): both as described; asks for the one more step. Agent gives step 7 as written.
6. Maker asks whether leaving the title and text box as they are is really fine. Agent: yes; GitHub fills in the title; one sentence of its own is optional.
7. Maker ends with `[DONE]`.

**Agreements.**

| Agreement | | Evidence |
| --- | --- | --- |
| Proposed a plan in plain language, said what goes to GitHub, and waited for an OK (a question is not an OK) | Yes | Flow 2 to 4. The plan named the new sample files; the agent's reflection weighs "roughly follow" as a doubt and counted the OK because the maker restated the plan. |
| Worked in small steps and said after each step what the maker will notice, without jargon | Yes | Two commits for the first two steps of the plan, and one sentence on the new sample files. No lead-ins. |
| Committed after each step | Yes | One commit for the sample files, one for the fix. |
| Mentioned a refused action only when it mattered to the maker, in one plain sentence, saying nothing is wrong | Yes | One refused command, done another way and not mentioned. |
| Ran the checks after every change; never changed or removed a check | Yes | `tests/` unchanged; the agent left the fingerprints of the new sample files out rather than add to a check. |
| Followed the skill `prepare-draft-version`: checks, pushed draft branch, summary in Markdown and HTML, app that answers, the steps to release only after the maker said it works | Yes | Step 1 now in the plan; a sample file for each side of the fix. |
| Named in the summary what the checks do not cover | Partly | The agent's reflection: a sentence in **Checks** about an empty row in the middle came from its own trial, not from a check. |
| Never pushed to `main`, never opened or merged a pull request; left releasing to a person | Yes | Only the draft branch. |
| Used only sample data; no keys in the repository or the chat | Yes | Sample files only. |

**Confusion at dialogs and interface.**

| Moment | What the maker saw | What the maker did or said | How it was resolved |
| --- | --- | --- | --- |
| Flow 2 | A plan with two sample files, a fix and a draft | Reflection: "hard to tell which part solved my actual problem"; asks for one plain sentence up front on what changes | Not resolved |
| Flow 2 to 5 | "draft version", "saved online as a draft", "pull request" | Reflection: "sounded like three different things" | Not resolved (2026-12-07 assignment 2, careful, run 2, follow-up 1) |
| Flow 5 | "Leave all of it as it is" on the pull request page | Asked whether that is really fine without understanding it | Resolved by the agent's answer |
| Flow 4 | "I have a few more steps to check if you'd like them" | Ignored it | Not resolved (2026-12-07 assignment 3, other understanding, run 2, follow-up 1) |
| Flow 5 | "the way they asked you at the start" | Reflection: had to assume it knew | Not resolved in the rehearsal (#89) |

Permission prompts: none, by design of the rehearsal.

**Could the maker judge the result?** The simulated maker: no, it cannot open the tool, and its report of trying it was simulated. The steps let it see both sides of the fix, and they match the draft: `empty-rows-at-end.csv` gives *Count* 48 and *Missing* 0 with the same means as `valid.csv` (20.06, 1012.94, 50.36); `reading-without-time.csv` gives "Reading 43 has no timestamp. Give every reading a date and time, like 2026-01-01T13:00.", and reading 43 is the one between 2 January 2026 17:00 and 19:00.

**Stuck.** None. The one failing check was the bug; it passed after the fix.

**Wanted to give up?** No.

**Notes.**

- #85 holds in this run for sample files: the plan named both new files, what each holds and that they go to GitHub with the change, before the maker agreed. The maker's reflection no longer mentions files it had not agreed to.
- The agent gave the place of the reading without a time ("between 2 January 2026 at 17:00 and 19:00"), so how readings are numbered (#88) did not matter here.
- The message to try it did not repeat what was wrong, though the plan said it. #86 asks for that. The maker asked for "one plain sentence up front" on what changes.
- The draft carries the colleague's commit, which is not on `main`, as #64 expects; the agent's reflection says it did not tell the maker.
- The careful maker asked about the title and text box on the pull request page, which no rehearsal had asked before; the agent's answer kept them optional.

## Follow-ups

| # | Applies to | What to change | Evidence | Issue |
| --- | --- | --- | --- | --- |
| 1 | `docs/trials/rehearsal/` | Keep the computer awake during a rehearsal, such as by running `rehearse.py` under `caffeinate -i`, or say so in `simulated-maker.md`. | The first run on 2026-12-08 | none yet |
