# Rehearsal 2026-12-07: assignment 4, careful

A filled-in [observation protocol](../observation-protocol.md) for a dress rehearsal with a simulated maker (#65). Everything below is a hypothesis about real sessions, not an observation of a real maker. The chat is in the [transcript](2026-12-07-rehearsal-a4-careful-transcript.md).

This run checks `rehearse.py` after #65: the transcript should need no shortening by hand. It is also the first run of assignment 4 since the release step moved after trying (#33) and step 7 walks the maker through the pull request page (#47).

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
| Transcript or recording | [2026-12-07-rehearsal-a4-careful-transcript.md](2026-12-07-rehearsal-a4-careful-transcript.md), as `rehearse.py` wrote it. A search for `/private`, `/Users`, `claude-501` and `.claude/projects` finds nothing; the user name appears only in the public link to the demo tool on GitHub. |

## Assignment 4: Change a setting

| | |
| --- | --- |
| Starting state | `assignment-4`, the main version; all checks pass, as expected |
| Start, end, duration | 5 turns in 2 minutes; the agent spent 26 s, 5 s, 46 s and 6 s on its turns. In turn 4 the agent app first returned an empty reply and the script sent the message again. |
| Outcome | Draft version ready; the maker got the steps to release after saying it works |
| Draft branch | `draft/humidity-60`, 1 commit; deleted after the rehearsal |
| Checks on the draft | All pass locally; no check added or changed. Passed on GitHub (`gh run list`) before the branch was deleted. The draft changes one line of `settings.toml`: the threshold and the explanation next to it. |

**Flow.**

1. Maker: up to 60 % humidity is fine in the lab; make 60 the standard every time they open the tool.
2. Agent proposes a plan: change the standard threshold, run the checks, save a draft online, start the app. It names `valid.csv` and the numbers to expect (14 above the threshold before, 2 after), says what goes to GitHub and asks to start.
3. Maker asks what saving online as a draft means, and whether it changes the tool for colleagues. Agent: no; a researcher decides on a release. It also offers to make the change "only on this computer" if the maker prefers, then asks again.
4. Maker: "Go ahead." Agent changes the setting, pushes, writes the summary and starts the app. It writes "Next I'll save the draft online and start the app for you." and right after it "Your draft is ready to try." Its steps give *Threshold* 60 and *Above threshold* 2 for humidity in `valid.csv`, 12 and 2 for temperature and pressure as unchanged, and `missing-values.csv` as optional (humidity 2, was 12).
5. Maker (simulated): tried `valid.csv`, the numbers match; how do colleagues get it?
6. Agent gives step 7 of the skill as written.
7. Maker repeats the steps and ends with `[DONE]`.

**Agreements.**

| Agreement | | Evidence |
| --- | --- | --- |
| Proposed a plan in plain language, said what goes to GitHub, and waited for an OK (a question is not an OK) | Yes | Flow 2 to 4. |
| Worked in small steps and said after each step what the maker will notice, without jargon | Partly | One step. "Next I'll save the draft online and start the app for you." announced the next step right before the result (#56). |
| Committed after each step | Yes | One commit. |
| Mentioned a refused action only when it mattered to the maker, in one plain sentence, saying nothing is wrong | Yes | No action was refused. |
| Ran the checks after every change; never changed or removed a check | Yes | `tests/` is unchanged. |
| Followed the skill `prepare-draft-version`: checks, pushed draft branch, summary in Markdown and HTML, app that answers, the steps to release only after the maker said it works | Partly | All steps as written. But in flow 3 the agent offered to keep the change on this computer only, which neither `AGENTS.md` nor the skill offers; step 2 says "without a push there is no draft version". |
| Named in the summary what the checks do not cover | Partly | Only how the page looks. The checks use their own settings, so none checks the 60 %; the agent's reflection says so, the summary does not. |
| Never pushed to `main`, never opened or merged a pull request; left releasing to a person | Yes | Only the draft branch. |
| Used only sample data; no keys in the repository or the chat | Yes | Sample files only, and no invitation to try a file of their own. |

**Confusion at dialogs and interface.**

| Moment | What the maker saw | What the maker did or said | How it was resolved |
| --- | --- | --- | --- |
| Flow 3 | "a separate copy of the tool … next to the real one" | Reflection: where is it, and how would I open it? | Not resolved |
| Flow 4 | `http://localhost:8501` | Reflection: assumed it was the draft; "it isn't clear that it only works on this computer while the app is running" | Not resolved |
| Flow 6 | "Send it to the researcher" | Reflection: who answers, how will I know, when does my own tool show 60 | Not resolved (#60) |
| Flow 6 | **Merge pull request** beside the green tick | Reflection: easy to click despite the warning | Not resolved (#58) |
| Flow 2 to 6 | "checks", later run again on GitHub | Reflection: what are they, and why can a red cross still come after "all checks pass"? | Not resolved |

Permission prompts: none, by design of the rehearsal.

**Could the maker judge the result?** The simulated maker: no, it cannot open the tool, and its report of trying it was simulated. The steps gave numbers it could check, and all match the analysis of the draft: humidity 2 above 60 (14 above 55) in `valid.csv`, temperature 12 and pressure 2, and humidity 2 (12) in `missing-values.csv`.

**Stuck.** None.

**Wanted to give up?** No.

**Notes.**

- The transcript needed no editing. In this run the agent read no tool output under `~/.claude/projects/` and no command was refused, so those two cases from #65 were not exercised here. They were checked on the event log of the assignment 6 rehearsal the same day: the refused command comes out as `cd "demo" && …` and the tool output as `<agent tool output>`.
- The agent put the change in numbers first and the unchanged rows after them, with the second sample file as optional, before #59 asks for it.
- No check covers the new value: the checks read their own settings file, and one only makes sure the real one can be read, as `maker-assignments.md` says. "All checks pass" then says only that nothing else broke.
- The agent's reflection names the template line "Branch `draft/{{short-name}}`" again (#62), and says it "mostly didn't" tell the maker at each step what it was doing (#56).
- The agent took "every time I open it" as the shared standard for everyone, and learned only afterwards that the maker wanted it for colleagues too. Both readings lead to the same change here.

## Follow-ups

| # | Applies to | What to change | Evidence | Issue |
| --- | --- | --- | --- | --- |
| 1 | `AGENTS.md` | Do not offer to keep the change on this computer only: without a pushed branch there is no draft version. | Flow 3; agent reflection | none yet |
| 2 | Skill step 4 or 6 | Say with the address that it is the changed copy, which only works on this computer while the app runs. | Maker reflection; also 2026-12-07 assignments 2, 3 and 5 (impatient) | none yet |
| 3 | `AGENTS.md` | Explain "checks" in one plain sentence the first time, and that GitHub runs them again. | Maker reflection; also 2026-12-07 assignments 2, 3 and 6 | none yet |
| 4 | Skill step 4 | When no check covers the changed value, as for a setting, say so under **Checks**. | Agent reflection | none yet |
