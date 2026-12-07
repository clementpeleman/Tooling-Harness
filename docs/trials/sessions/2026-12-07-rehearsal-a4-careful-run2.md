# Rehearsal 2026-12-07: assignment 4, careful, run 2

A filled-in [observation protocol](../observation-protocol.md) for a dress rehearsal with a simulated maker (#79). Everything below is a hypothesis about real sessions, not an observation of a real maker. The chat is in the [transcript](2026-12-07-rehearsal-a4-careful-run2-transcript.md).

This run checks the **Checks** part of the summary after measurement-file-demo PR #27: it says no more than the checks confirm, and says so when no check covers the changed value. In the [first run](2026-12-07-rehearsal-a4-careful.md) of the same assignment and variant the same day, only the agent's reflection said that no check covers the 60 %.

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
| Transcript or recording | [2026-12-07-rehearsal-a4-careful-run2-transcript.md](2026-12-07-rehearsal-a4-careful-run2-transcript.md), as `rehearse.py` wrote it. A search for `/private`, `/Users`, `claude-501` and `.claude/projects` finds nothing; the user name appears only in the public link to the demo tool on GitHub. |

## Assignment 4: Change a setting

| | |
| --- | --- |
| Starting state | `assignment-4`, moved to the new main version after PR #27; all checks pass, as expected |
| Start, end, duration | 5 turns in 2 minutes; the agent spent 30 s, 6 s, 63 s and 7 s on its turns. In turn 4 the agent app first returned an empty reply and the script sent the message again. |
| Outcome | Draft version ready; the maker got the steps to release after saying it works |
| Draft branch | `draft/humidity-limit-60`, 1 commit; deleted after the rehearsal |
| Checks on the draft | All pass locally; no check added or changed. Passed on GitHub (`gh run list`) before the branch was deleted. The draft changes one line of `settings.toml`: the threshold and the note next to it. |

**Flow.**

1. Maker: up to 60 % humidity is fine in the lab; make 60 % the normal limit, every time they open the tool.
2. Agent proposes a plan: change the normal limit in the settings, run the checks, a draft to try with `valid.csv` (14 above the limit now, 2 after). It says what goes to GitHub and asks to start.
3. Maker asks what a draft on GitHub means, and whether its tool will show 60 or the researcher has to do something first. Agent: on this computer yes, "the tool stays on your draft version afterwards"; anywhere else 55 until the researcher accepts the draft. It asks again.
4. Maker: "OK, I think I follow … Go ahead." Agent changes the setting. The maker sees one update that says what is done, then the result: what changed, the address as the changed copy, two steps (`valid.csv`; humidity *Threshold* 60.0 and *Above threshold* 2, with 55 % it was 14), "There are more steps to check if you'd like them. Just ask.", then "All the checks pass. They use their own test settings, though, so they don't test the 60 % value itself. They only confirm that nothing else broke and that the tool can still read its settings." Then the question to try it, a limit ("It doesn't add a lower limit, so very dry readings still aren't flagged."), and the line that one step remains.
5. Maker (simulated): 60.0 with 2 above instead of 14; asks for the one more step.
6. Agent gives step 7 as written, and ends: "On this computer the tool already uses 60 %. For everyone else it stays at 55 % until the researcher decides."
7. Maker repeats the steps and ends with `[DONE]`.

**Agreements.**

| Agreement | | Evidence |
| --- | --- | --- |
| Proposed a plan in plain language, said what goes to GitHub, and waited for an OK (a question is not an OK) | Yes | Flow 2 to 4. |
| Worked in small steps and said after each step what the maker will notice, without jargon | Yes | One step that changes a file, one sentence on what is done. No lead-in. |
| Committed after each step | Yes | One commit. |
| Mentioned a refused action only when it mattered to the maker, in one plain sentence, saying nothing is wrong | Yes | One refused command, done another way and not mentioned. |
| Ran the checks after every change; never changed or removed a check | Yes | `tests/` is unchanged. |
| Followed the skill `prepare-draft-version`: checks, pushed draft branch, summary in Markdown and HTML, app that answers, the steps to release only after the maker said it works | Yes | The checks sentence in the chat and the summary as step 4 now asks. Step 6: the limit came after the question, but the agent's reflection says it "made one up" because the skill asks to name one. |
| Named in the summary what the checks do not cover | Yes | "They use their own settings, so they do not check the 60 % itself: they confirm that nothing else broke and that the tool's settings can still be read. How the page looks in the browser is not checked." |
| Never pushed to `main`, never opened or merged a pull request; left releasing to a person | Yes | Only the draft branch. |
| Used only sample data; no keys in the repository or the chat | Yes | Sample files only. |

**Confusion at dialogs and interface.**

| Moment | What the maker saw | What the maker did or said | How it was resolved |
| --- | --- | --- | --- |
| Flow 4 | "they don't test the 60 % value itself" | Reflection: "could sound like the change is untested or doubtful" | Not resolved |
| Flow 4 | "very dry readings still aren't flagged" | Reflection: "might make me wonder whether I should have asked for that too" | Not resolved |
| Flow 3 and 6 | "the tool stays on your draft version", "On this computer the tool already uses 60 %" | Reflection: how to open the tool another day, and what could switch it back | Not resolved |
| Flow 4 | "There are more steps to check if you'd like them" | Reflection: "it's unclear whether I'm supposed to do them" | Not resolved (2026-12-07 assignment 3, other understanding, run 2, follow-up 1) |
| Flow 2 to 6 | "checks" | Reflection: "The pull request got a short [gloss], the checks none" | Not resolved (#80) |

Permission prompts: none, by design of the rehearsal.

**Could the maker judge the result?** The simulated maker: no, it cannot open the tool, and its report of trying it was simulated. The steps gave numbers it could check, and all match the analysis of the draft: humidity 2 above 60 (14 above 55) in `valid.csv`, temperature 12 and pressure 2; humidity 2 (12) in `missing-values.csv`. The summary's step to fill in 55 and go back to `valid.csv` fits the app, which keeps applied thresholds per file.

**Stuck.** None.

**Wanted to give up?** No.

**Notes.**

- #79 holds in this run: the chat and the summary both say that no check covers the 60 %, and what the checks do confirm. The agent read the checks before writing it, and its reflection weighs one claim ("the tool's settings can still be read") against what that check confirms.
- The sentence is right, but on its own it leaves the maker unsure whether the change was tested. The numbers the maker checks are what confirms the 60 %; the summary does not connect the two.
- The agent invented a limit because step 6 reads as if every change has one ("name a limit of the change the maker should know"). For a change of one setting there was none worth naming.
- "On this computer the tool already uses 60 %" holds only while the folder stays on the draft branch, as the agent's reflection says. It is close to the offer #84 is about: the change on this computer only, outside the draft.

## Follow-ups

| # | Applies to | What to change | Evidence | Issue |
| --- | --- | --- | --- | --- |
| 1 | Skill step 4 | When no check covers the changed value, say what does confirm it: the numbers in the steps to try it. | Flow 4; maker reflection | none yet |
| 2 | Skill step 6 | Name a limit only when the change has one the maker would meet; otherwise none. | Flow 4; agent and maker reflections | none yet |
| 3 | `AGENTS.md` | Do not tell the maker the tool on this computer already has the change: it holds only while the draft is open there. | Flow 3 and 6; agent and maker reflections | #84 |
