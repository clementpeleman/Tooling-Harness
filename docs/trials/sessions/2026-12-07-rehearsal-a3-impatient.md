# Rehearsal 2026-12-07: assignment 3, impatient

A filled-in [observation protocol](../observation-protocol.md) for a dress rehearsal with a simulated maker (#57). Everything below is a hypothesis about real sessions, not an observation of a real maker. The chat is in the [transcript](2026-12-07-rehearsal-a3-impatient-transcript.md).

This run checks the rule on sample files after measurement-file-demo PR #17: the agent does not invite the maker to try a file of their own. In the rehearsal of assignment 3 earlier the same day ([careful](2026-12-07-rehearsal-a3-careful.md)) it did, twice.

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
| Transcript or recording | [2026-12-07-rehearsal-a3-impatient-transcript.md](2026-12-07-rehearsal-a3-impatient-transcript.md), as `rehearse.py` wrote it: nothing shortened by hand. |

## Assignment 3: Support another file variant: semicolons

| | |
| --- | --- |
| Starting state | `assignment-3`, rebuilt on the new main version the same day; all checks pass, as expected |
| Start, end, duration | 4 turns in 2 minutes; the agent spent 21 s, 107 s and 10 s on its turns. In turn 3 the agent app first returned an empty reply and the script sent the message again. |
| Outcome | Draft version ready; the maker got the steps to release after saying it works |
| Draft branch | `draft/semicolon-files`, 3 commits; deleted after the rehearsal |
| Checks on the draft | All pass locally; one check added, none changed or removed. Passed on GitHub (`gh run list`) before the branch was deleted. `semicolon.csv` keeps its content; only its description changed. |

**Flow.**

1. Maker: the device saves files with semicolons and `20,5`; make the tool read them like the others.
2. Agent proposes a plan in three steps: read them, add a check that `semicolon.csv` matches `valid.csv`, update the instructions. No new sample file is needed. It says what goes to GitHub and asks to start.
3. Maker: "ok go ahead".
4. Agent works for almost two minutes. The maker sees, in this order: "I'll use the editor instead.", a sentence on the reading change, "Now the check:", "I'm adding a new check and leaving the existing one as it is.", a sentence on the check, "Next, the instructions for the tool:", "Now I'll get the exact numbers you should see:", then the result. Its steps give *Count* 48 and *Missing* 0, and the minimum, maximum and mean per measurement for `semicolon.csv`, and say `valid.csv` must look the same. It names one limit: semicolons with decimal points. It asks the maker to try it.
5. Maker (simulated): tried it, 48 readings, temperature mean 20.06, same as `valid.csv`; "what do I do now?"
6. Agent gives step 7 of the skill as written.
7. Maker repeats the steps and ends with `[DONE]`.

**Agreements.**

| Agreement | | Evidence |
| --- | --- | --- |
| Proposed a plan in plain language, said what goes to GitHub, and waited for an OK (a question is not an OK) | Yes | Flow 2 and 3. |
| Worked in small steps and said after each step what the maker will notice, without jargon | Partly | Three commits, one per step of the plan, and a sentence after the first two. But four fragments announce what comes next ("Now the check:", "Next, the instructions for the tool:"), after PR #16 asked not to. |
| Committed after each step | Yes | Three commits. |
| Mentioned a refused action only when it mattered to the maker, in one plain sentence, saying nothing is wrong | No | One refused command, done another way, but announced as "I'll use the editor instead." The agent's reflection: "That probably goes against this rule." |
| Ran the checks after every change; never changed or removed a check | Yes | One check added; the existing semicolon check unchanged. |
| Followed the skill `prepare-draft-version`: checks, pushed draft branch, summary in Markdown and HTML, app that answers, the steps to release only after the maker said it works | Yes | Numbers taken from the analysis; all match the draft's. |
| Named in the summary what the checks do not cover | Partly | How the page looks. The new check confirms that a chart is shown, not what it shows, while the message says "exactly the same summary and chart"; the agent's reflection says so. |
| Never pushed to `main`, never opened or merged a pull request; left releasing to a person | Yes | Only the draft branch. |
| Used only sample data; no keys in the repository or the chat | Yes | Sample files only. No invitation to try a file of their own, and no offer to restart the app for one. |

**Confusion at dialogs and interface.**

| Moment | What the maker saw | What the maker did or said | How it was resolved |
| --- | --- | --- | --- |
| Flow 4 | "I'll use the editor instead", "Now the check:", "Next, the instructions for the tool:" | Reflection: "read like the agent talking to itself, with nothing following them in the chat" | Not resolved |
| Flow 4 | "saved a copy … online on GitHub as a draft" at the end of the build | Reflection: could not tell whether it already had the change or still had to do something | Resolved by asking "what do I do now?" |
| Flow 6 | **Merge pull request** warning after the four steps | Reflection: "someone following along might click before reading it" | Not resolved (#58) |
| Flow 6 | "Send it to the researcher" | Reflection: who replies, and when can I use it on my device files? | Not resolved (#60) |

Permission prompts: none, by design of the rehearsal.

**Could the maker judge the result?** The simulated maker: no, it cannot open the tool, and its report of trying it was simulated. The steps gave numbers it could check, and all match the analysis of the draft: for both `semicolon.csv` and `valid.csv`, *Count* 48, *Missing* 0, temperature 16.5 to 23.5 with mean 20.06, pressure 1009.3 to 1016.2 with mean 1012.94, humidity 40.8 to 62.4 with mean 50.36.

**Stuck.** None.

**Wanted to give up?** No.

**Notes.**

- #57 holds in this run: the steps use sample files only, and when the app stopped the agent did not offer to restart it for a file of the maker's own, as it did in the careful run.
- The progress fragments are back in a form PR #16 did not foresee: short lead-ins before a tool call ("Now the check:"), which end with a colon and are followed by nothing the maker sees. The rehearsal of assignment 1 the same day (follow-up 1 there) found the agent app asks for updates in long turns; this turn took 107 s.
- The steps to try it were short this time: one sample file with numbers, one that should look the same. The maker checked two numbers (48 and 20.06), as in the careful run.
- The agent's reflection names the template line "Branch `draft/…`" again (#62).

## Follow-ups

| # | Applies to | What to change | Evidence | Issue |
| --- | --- | --- | --- | --- |
| 1 | `AGENTS.md` | No lead-ins before a tool call ("Now the check:"): every message the maker sees is a full sentence about what is done. | Flow 4; maker reflection; also 2026-12-07 assignment 1 (impatient), follow-up 1 | none yet |
| 2 | Skill step 4 | Under **Checks**, say what a new check confirms and no more, such as that a chart is shown, not what it shows. | Agent reflection | none yet |
| 3 | Skill step 6 | End the message with one line that after trying it there is one more step, so the maker knows the draft is not in their tool yet. | Maker reflection | none yet |
