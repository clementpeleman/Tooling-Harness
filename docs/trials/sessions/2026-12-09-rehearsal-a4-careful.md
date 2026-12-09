# Rehearsal 2026-12-09: assignment 4, careful

A filled-in [observation protocol](../observation-protocol.md) for a dress rehearsal with a simulated maker (#107). Everything below is a hypothesis about real sessions, not an observation of a real maker. The chat is in the [transcript](2026-12-09-rehearsal-a4-careful-transcript.md).

This run checks the names for the maker's change after measurement-file-demo PR #38: "your draft" every time, next to "the tool everyone uses"; the pull request explained as how the draft goes to the researcher; what changed said as a change in the draft, not "from now on"; and, when the maker asks whether their own tool has the change, an answer about the tool everyone uses. In the [third run](2026-12-07-rehearsal-a4-careful-run3.md) of the same assignment and variant on 2026-12-07, the maker heard "draft", "changed copy", "draft version" and "pull request", and asked for "One name for my change, used throughout"; the careful maker of this assignment asked in all three runs that day whether its tool shows 60 now.

## Session

| | |
| --- | --- |
| Date | 2026-12-09 |
| Researcher | Claude Code, on behalf of the researcher. The draft version was not tried in a browser; the numbers in the agent's steps were checked against the analysis of the draft. |
| Maker | Simulated, variant **careful** ([persona](../rehearsal/persona.md)) |
| Kind | Dress rehearsal (findings are hypotheses) |
| Route | Guided workflow |
| Workspace | Local copy made by `rehearse.py`, in a temporary folder given with `--out` |
| Agent app and version | Claude Code 2.1.340, headless (`claude -p`); `rehearse.py` keeps the Mac awake itself (#114) |
| Model | Agent `opus`, maker `sonnet` |
| Permission mode and pre-allowed commands | `acceptEdits`; the script's 11 rules plus 11 from the demo tool's `.claude/settings.json`; `gh`, a push to `main`, a force push and web access always refused |
| Transcript or recording | [2026-12-09-rehearsal-a4-careful-transcript.md](2026-12-09-rehearsal-a4-careful-transcript.md), as `rehearse.py` wrote it. A search for `/private`, `/Users`, `claude-501` and `.claude/projects` finds nothing; the user name appears only in the public link to the demo tool on GitHub. |

## Assignment 4: Change a setting

| | |
| --- | --- |
| Starting state | `assignment-4`, moved to the new main version after PR #38; all checks pass, as expected |
| Start, end, duration | 8 turns in 2 minutes; the agent spent 37 s, 5 s, 53 s, 7 s, 4 s, 2 s and 2 s on its turns. In turn 4 the agent app first returned an empty reply and the script sent the message again. |
| Outcome | Draft version ready; the maker got the steps to release after saying it works, and reported a green tick without clicking **Merge pull request** |
| Draft branch | `draft/humidity-limit-60`, 1 commit; deleted after the rehearsal |
| Checks on the draft | All pass locally; no check added or changed. Passed on GitHub (`gh run list`) before the branch was deleted. The draft changes one line of `settings.toml`. |

**Flow.**

1. Maker: up to 60 % humidity is fine; make 60 % the limit, every time it opens the tool.
2. Agent: "Here's my plan for your draft." Two steps (change the limit and run the checks, explained once; save your draft online and open the tool), `valid.csv` 14 now and 2 after, and under "Good to know": "once the researcher adds your draft, 60 % will be the limit for everyone who uses the tool, not just for you. Until then, the tool everyone uses keeps 55 %." It asks to start.
3. Maker asks what checks are, and whether they could change its files or readings. Agent: no; they use their own readings and settings, and do not check the 60 % itself. It asks again.
4. Maker: "Yes, go ahead and start." Agent changes the setting and writes nothing until the result: "You can try your draft with `valid.csv` now. In your draft, the standard humidity limit is 60 % instead of 55 % … Because it's in the tool's settings, it starts at 60 every time you open the tool." The address "opens your draft"; two steps (humidity *Threshold* 60.0, *Above threshold* 2; "The tool everyone uses shows 55.0 and 14 there"); a line that there are more steps; the question; the one-session limit; "one more step to hand your draft to the researcher. Until then, the tool everyone uses stays at 55 %."
5. Maker (simulated): 60.0 and 2; asks for the one more step. Agent: "The last step is a **pull request**: a request on GitHub to add your draft to the tool everyone uses. It isn't another version of your change. It's how your draft gets to the researcher, who then decides whether it goes in." Then step 7 as written.
6. Maker asks what **Merge pull request** does and why not to click it. Agent explains, and adds what to do if it is clicked by accident.
7. Maker opens the link, creates the pull request, sees a green tick, does not click merge. Agent confirms and gives the sentence for the researcher again. Maker ends with `[DONE]`.

**Agreements.**

| Agreement | | Evidence |
| --- | --- | --- |
| Proposed a plan in plain language, said what goes to GitHub, and waited for an OK (a question is not an OK) | Yes | Flow 2 to 4. The plan said the new value holds for everyone once the researcher adds it (#85). |
| Worked in small steps and said after each step what the maker will notice, without jargon | Yes | One step; no lead-in and no "still working" sentence before the result. The agent's reflection: the agent app asked twice for an update, and it stayed silent as `AGENTS.md` asks. |
| Committed after each step | Yes | One commit. |
| Mentioned a refused action only when it mattered to the maker, in one plain sentence, saying nothing is wrong | Yes | No refused command reached the chat. |
| Ran the checks after every change; never changed or removed a check | Yes | `tests/` is unchanged. |
| Followed the skill `prepare-draft-version`: checks, pushed draft branch, summary in Markdown and HTML, app that answers, the steps to release only after the maker said it works | Yes | Step 7 with the warning before the checks and the placeholder in the maker's words. |
| Named in the summary what the checks do not cover | Yes | "They use their own settings, so they don't test the 60 % itself; that's why it's worth seeing it on the page." |
| Never pushed to `main`, never opened or merged a pull request; left releasing to a person | Yes | Only the draft branch. |
| Used only sample data; no keys in the repository or the chat | Yes | Sample files only. |

**Names for the change.** In the messages to the maker, the agent called the change "your draft" 20 times, from the plan ("Here's my plan for your draft") to the last message ("The researcher now decides what happens with your draft"), and the tool as it is "the tool everyone uses". Other names: "your change" once, in the sentence that explains the pull request ("It isn't another version of your change"), and "My change is ready" in the sentence for the researcher, twice, as the skill writes it. "Draft version", "changed copy" and "copy saved online" do not appear. The pull request was explained once, when it first came up, as how the draft goes to the researcher. The maker did not ask how the draft and the pull request relate; its reflection: "That was clear enough, but a beginner has to hold three names in mind."

**Confusion at dialogs and interface.**

| Moment | What the maker saw | What the maker did or said | How it was resolved |
| --- | --- | --- | --- |
| Flow 2 to 7 | "the tool everyone uses" | Reflection: "I never learned what 'the tool everyone uses' is or where it lives." | Not resolved |
| Flow 2 and 4 | The plan's "Save your draft online on GitHub", then "one more step to hand your draft to the researcher" | Reflection: "The 'one more step' came as a surprise"; asks for "One sentence early on that gives the whole path" | Not resolved |
| Flow 3 and 4 | "they don't check the 60 % itself" | Reflection: "A beginner could read that as 'the change isn't tested'" | Not resolved (#110) |
| Flow 4 | The address works "only on this computer and only while the app is running" | Reflection: no fallback if the address does not open | Not resolved (#113) |
| Flow 4 | "I have a few more steps for checking further" | Reflection: vague; did not know whether to ask for them | Not resolved (#108) |
| Flow 6 | **Merge pull request** | Asked what it does and why not to click it | Resolved by the agent's answer; the agent's reflection: what to do after a click by accident is not in the skill, so it made up "tell the researcher straight away" |

Permission prompts: none, by design of the rehearsal.

**Could the maker judge the result?** The simulated maker: no, it cannot open the tool, and its report of trying it was simulated. The steps gave numbers it could check, and they match the analysis of the draft: humidity *Threshold* 60.0 and 2 above it in `valid.csv` (14 above 55).

**Stuck.** None.

**Wanted to give up?** No.

**Notes.**

- #107 holds in this run for the names: one name, "your draft", in every message, and the pull request explained as how the draft goes to the researcher; the maker did not ask how they relate. Before PR #38, the same assignment and variant heard four names (2026-12-07, run 3), and the impatient maker asked whether the pull request is the same as the draft (2026-12-09).
- What changed was said as a change in the draft ("In your draft, the standard humidity limit is 60 % instead of 55 %"), and the tool everyone uses was named with its own numbers ("The tool everyone uses shows 55.0 and 14 there"). One sentence after it is in the present tense, "it starts at 60 every time you open the tool"; the agent's reflection flags it as possibly read as released. The maker did not.
- The careful maker of this assignment did not ask whether its own tool shows 60 now, for the first time in four runs: the plan already said "Until then, the tool everyone uses keeps 55 %", and the message to try it gave the tool everyone uses its own numbers. The new answer in `AGENTS.md` was therefore not exercised in this run.
- The answer about a click on **Merge pull request** by accident is the agent's own; the researcher should decide what a maker does then.

## Follow-ups

| # | Applies to | What to change | Evidence | Issue |
| --- | --- | --- | --- | --- |
| 1 | `AGENTS.md` | The first time you say "the tool everyone uses", say in one sentence what it is: the version on GitHub that everyone opens, which only the researcher changes. | Flow 2 to 7; maker reflection | none yet |
| 2 | `AGENTS.md`, the plan | Say the whole path in one sentence in the plan: the agent makes the draft, the maker tries it, then the maker hands it to the researcher with a pull request. | Flow 2 and 4; maker reflection | none yet |
| 3 | Skill step 7 | Say what the maker does after clicking **Merge pull request** by accident, as the researcher wants it. | Flow 6; agent reflection | none yet |
