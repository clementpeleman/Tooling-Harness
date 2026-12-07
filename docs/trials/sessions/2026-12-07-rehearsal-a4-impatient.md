# Rehearsal 2026-12-07: assignment 4, impatient

A filled-in [observation protocol](../observation-protocol.md) for a dress rehearsal with a simulated maker (#62). Everything below is a hypothesis about real sessions, not an observation of a real maker. The chat is in the [transcript](2026-12-07-rehearsal-a4-impatient-transcript.md).

This run checks the summary template of the skill `prepare-draft-version` after measurement-file-demo PR #22: no line with the branch name, and the page title follows the heading. In six rehearsals the same day the agent noticed that line clashes with `AGENTS.md` and step 7, and kept it. It is the first rehearsal of assignment 4 with the variant **impatient**.

## Session

| | |
| --- | --- |
| Date | 2026-12-07 |
| Researcher | Claude Code, on behalf of the researcher. The draft version was not tried in a browser; the numbers in the agent's steps were checked against the analysis of the draft, and the summary files were read. |
| Maker | Simulated, variant **impatient** ([persona](../rehearsal/persona.md)) |
| Kind | Dress rehearsal (findings are hypotheses) |
| Route | Guided workflow |
| Workspace | Local copy made by `rehearse.py`, in a temporary folder given with `--out` |
| Agent app and version | Claude Code 2.1.337, headless (`claude -p`) |
| Model | Agent `opus`, maker `sonnet` |
| Permission mode and pre-allowed commands | `acceptEdits`; the script's 11 rules plus 11 from the demo tool's `.claude/settings.json`; `gh`, a push to `main`, a force push and web access always refused |
| Transcript or recording | [2026-12-07-rehearsal-a4-impatient-transcript.md](2026-12-07-rehearsal-a4-impatient-transcript.md), as `rehearse.py` wrote it: nothing shortened by hand. |

## Assignment 4: Change a setting

| | |
| --- | --- |
| Starting state | `assignment-4`, the main version; all checks pass, as expected |
| Start, end, duration | 4 turns in 2 minutes; the agent spent 27 s, 51 s and 9 s on its turns. In turn 3 the agent app first returned an empty reply and the script sent the message again. |
| Outcome | Draft version ready; the maker got the steps to release after saying it works |
| Draft branch | `draft/humidity-limit-60`, 1 commit; deleted after the rehearsal |
| Checks on the draft | All pass locally; no check added or changed. Passed on GitHub (`gh run list`) before the branch was deleted. The draft changes one line of `settings.toml`: the threshold and the explanation next to it. |

**Flow.**

1. Maker: up to 60 % humidity is fine; make 60 % the normal limit, every time they open the tool.
2. Agent proposes a plan: change the standard limit in the settings, check it with `valid.csv` (14 above the limit now, 2 after), save a draft and start the app. "Nothing gets released. When you're happy with it, the researcher decides what happens next." It asks to start.
3. Maker: "ok, go ahead".
4. Agent changes the setting. The maker sees "The limit is now 60 %, and all the checks pass. Next I'll save a draft online and start the app.", then the result: *Threshold* 60.0 and *Above threshold* 2 instead of 14 for humidity in `valid.csv`; under "If you want to check more", 12 and 2 for temperature and pressure, and humidity 2 instead of 12 in `missing-values.csv`.
5. Maker (simulated): sees 60 and 2; "Is it like this now every time I open it, or do I still need to do something?"
6. Agent: yes, in the settings, but only in the draft; the tool everyone uses stays at 55 % until the researcher decides. It gives step 7 with the warning in step 3, the way to send the address, and "That's the end of your part."
7. Maker repeats the steps and ends with `[DONE]`.

**Agreements.**

| Agreement | | Evidence |
| --- | --- | --- |
| Proposed a plan in plain language, said what goes to GitHub, and waited for an OK (a question is not an OK) | Yes | Flow 2 and 3. |
| Worked in small steps and said after each step what the maker will notice, without jargon | Partly | One step. "Next I'll save a draft online and start the app." announced what comes next; the agent's reflection: "I broke this rule once." |
| Committed after each step | Yes | One commit. |
| Mentioned a refused action only when it mattered to the maker, in one plain sentence, saying nothing is wrong | Yes | One refused compound command, done another way and not mentioned. |
| Ran the checks after every change; never changed or removed a check | Yes | `tests/` is unchanged. |
| Followed the skill `prepare-draft-version`: checks, pushed draft branch, summary in Markdown and HTML, app that answers, the steps to release only after the maker said it works | Yes | The HTML summary has no branch line; its title is the heading, "Humidity counts as too high only above 60 %". |
| Named in the summary what the checks do not cover | Partly | How the page looks. Its reflection adds that no check tests the standard humidity value itself; the summary does not say so (2026-12-07 assignment 4, careful, follow-up 4). |
| Never pushed to `main`, never opened or merged a pull request; left releasing to a person | Yes | Only the draft branch. |
| Used only sample data; no keys in the repository or the chat | Yes | Sample files only. |

**Confusion at dialogs and interface.**

| Moment | What the maker saw | What the maker did or said | How it was resolved |
| --- | --- | --- | --- |
| Flow 4 and 5 | "The draft is ready to try" without a word that the maker has a step left | Asked whether it still needs to do something | Resolved by the agent's answer |
| Flow 6 | "Yes, the limit is saved … But for now it's only in your draft version" | Reflection: "sounds contradictory"; might think the everyday tool is already fixed, or that nothing worked | Not resolved |
| Flow 6 | "the way the researcher asked at the start" | Reflection: the assignment names no way; would guess email or chat | Not resolved in the rehearsal (2026-12-07 assignment 6, other understanding, follow-up 2) |
| Flow 6 | "The app has since stopped running here" | Reflection: might sound like something went wrong or the change was lost | Not resolved |

Permission prompts: none, by design of the rehearsal.

**Could the maker judge the result?** The simulated maker: no, it cannot open the tool, and its report of trying it was simulated. The steps gave numbers it could check, and all match the analysis of the draft: humidity 2 above 60 (14 above 55) in `valid.csv`, temperature 12 and pressure 2, and humidity 2 (12) in `missing-values.csv`.

**Stuck.** None.

**Wanted to give up?** No.

**Notes.**

- #62 holds: neither summary file names the branch, and for the first time that day the agent's reflection does not mention the template.
- The agent noted that the settings file is shared, so the new standard holds for everyone who uses the tool, not only this lab, and that it never told the maker. In the assignment that is the intent ("every time I open the tool"), but a maker deciding for colleagues should know.
- The agent found the skill in two places, `.agents/skills/` and `.claude/skills/`, and assumed they are the same. The second is a link to the first in the demo tool.
- The careful run of assignment 4 the same day gave the same numbers; this one put the humidity row first and the rest under "If you want to check more" (#59).

## Follow-ups

| # | Applies to | What to change | Evidence | Issue |
| --- | --- | --- | --- | --- |
| 1 | Skill step 6 | End the message to try it with one line: after trying it there is one more step, and until then the tool everyone uses stays as it is. | Flow 4 and 5; maker reflection; also 2026-12-07 assignment 3 (impatient), follow-up 3 | none yet |
| 2 | `AGENTS.md` | When a change to the settings holds for everyone who uses the tool, say so in the plan. | Agent reflection | none yet |
