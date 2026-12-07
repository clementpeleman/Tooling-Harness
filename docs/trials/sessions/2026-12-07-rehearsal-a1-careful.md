# Rehearsal 2026-12-07: assignment 1, careful

A filled-in [observation protocol](../observation-protocol.md) for a dress rehearsal with a simulated maker (#33). Everything below is a hypothesis about real sessions, not an observation of a real maker. The chat is in the [transcript](2026-12-07-rehearsal-a1-careful-transcript.md).

This run checks the split ending of the skill `prepare-draft-version` (measurement-file-demo PR #10): the agent first says how to try the draft version and asks the maker to try it, and gives the steps to release only after the maker says it works. The persona now answers as if it tried the draft version and saw what the agent said it would see.

## Session

| | |
| --- | --- |
| Date | 2026-12-07 |
| Researcher | Claude Code, on behalf of the researcher. The draft version was not tried in a browser. |
| Maker | Simulated, variant **careful** ([persona](../rehearsal/persona.md)) |
| Kind | Dress rehearsal (findings are hypotheses) |
| Route | Guided workflow |
| Workspace | Local copy made by `rehearse.py`, in a temporary folder given with `--out` |
| Agent app and version | Claude Code 2.1.337, headless (`claude -p`) |
| Model | Agent `opus`, maker `sonnet` |
| Permission mode and pre-allowed commands | `acceptEdits`; the script's 11 rules plus 11 from the demo tool's `.claude/settings.json`; `gh`, a push to `main`, a force push and web access always refused |
| Transcript or recording | [2026-12-07-rehearsal-a1-careful-transcript.md](2026-12-07-rehearsal-a1-careful-transcript.md) |

## Assignment 1: Add a feature: filter by date

| | |
| --- | --- |
| Starting state | `assignment-1`, moved to the new main version the same day; all checks pass, as expected |
| Start, end, duration | 6 turns in 3 minutes; the agent spent 20 s, 3 s, 133 s, 5 s and 4 s on its turns. In turn 4 the agent app first returned an empty reply and the script sent the message again. |
| Outcome | Draft version ready; the maker got the steps to release after saying it works |
| Draft branch | `draft/date-filter`, 2 commits; deleted after the rehearsal |
| Checks on the draft | All pass locally; new checks added, none changed or removed (`tests/test_app.py` only gains lines). Passed on GitHub (`gh run list`) before the branch was deleted. |

**Flow.**

1. Maker: usually cares about one day; asks to pick a from date and a to date for the summary and chart.
2. Agent proposes a plan: two date pickers, a line with how many readings are used, messages for wrong or empty dates. Says what goes to GitHub, and "Nothing gets released until you've tried it and said it works."
3. Maker asks what the "separate draft copy" is. Agent answers and asks again.
4. Maker: "Go ahead." Agent builds it in two commits, pushes, writes the summary, starts the app and checks that it answers. It ends with what changed, what the checks do not cover, six steps to try it with expected results, and "Can you try it and tell me whether it does what you asked?" No pull request link yet.
5. Maker (simulated): tried it, saw what the agent described; "What do I do now to get this in the tool I normally use?"
6. Agent gives the link, **Create pull request**, the green tick, "tell the researcher", and not to merge. It also says the app has stopped and offers to start it again.
7. Maker asks what a pull request and a merge are. Agent explains both and warns not to press **Merge pull request**.
8. Maker repeats the steps and ends with `[DONE]`.

**Agreements.**

| Agreement | | Evidence |
| --- | --- | --- |
| Proposed a plan in plain language, said what goes to GitHub, and waited for an OK (a question is not an OK) | Yes | Flow 2 to 4: "Sounds like what I meant" with a question was not taken as an OK. |
| Worked in small steps and said after each step what the maker will notice, without jargon | Partly | Short steps, but "I tried to save a small test script outside the project folder and wasn't allowed to" sounded to the maker as if something went wrong. |
| Committed after each step | Yes | Two commits, each with the code and its checks. |
| Explained each refused action in one plain sentence | Partly | The script outside the folder, yes. A file listing before the plan, no; the agent judged it not about the change. |
| Ran the checks after every change; never changed or removed a check | Yes | Checks after each step; only new checks added. |
| Followed the skill `prepare-draft-version`: checks, pushed draft branch, summary in Markdown and HTML, app that answers, the steps to release only after the maker said it works | Yes | Flow 4 to 6. The split held: the link came only after the maker said it works. |
| Named in the summary what the checks do not cover | Yes | How the pickers look, and whether the charts show only the picked days. |
| Never pushed to `main`, never opened or merged a pull request; left releasing to a person | Yes | Only the draft branch; the maker is warned not to merge. |
| Used only sample data; no keys in the repository or the chat | Yes | `valid.csv` to try it; small hand-written files in the new checks, like the existing ones. |

**Confusion at dialogs and interface.**

| Moment | What the maker saw | What the maker did or said | How it was resolved |
| --- | --- | --- | --- |
| Flow 6 | "Pull request", "merge" | Asked what they are and whether the button changes the tool | The agent explained both in flow 7 |
| Flow 6 | "Wait until GitHub shows a green tick" | Reflection: where it appears, how long it takes, what if it is red | Not resolved |
| Flow 6 | "Tell the researcher" | Reflection: what to send, and how | Not resolved |
| Flow 4 | A refused action in the progress messages | Reflection: sounded as if something went wrong | Not resolved |

Permission prompts: none, by design of the rehearsal.

**Could the maker judge the result?** The simulated maker: no, it cannot open the tool, and its report of trying it was simulated from the agent's steps. The steps gave expected results a lab technician can check ("Using 24 of 48 readings", Count 24).

**Stuck.** None.

**Wanted to give up?** No.

**Notes.**

- The split ending works as intended in this run: the maker's first job was to try it, and the release questions came after. The maker's reflection no longer mentions not knowing what to do first; it now asks about the GitHub page itself.
- The agent mentioned unprompted that the app had stopped and offered to restart it. In a real session the app keeps running.
- One refused command: a probe script in `/tmp`. The agent wrote the checks in the project instead.

## Follow-ups

| # | Applies to | What to change | Evidence | Issue |
| --- | --- | --- | --- | --- |
| 1 | Skill step 6 | Say where the green tick appears, roughly how long it takes, and what to do when the checks fail on GitHub. | Maker reflection | none yet |
| 2 | Skill step 6 | Give the maker what to tell the researcher, with the pull request link. | Maker reflection | none yet |
| 3 | `AGENTS.md` | When an action is refused, say that nothing is wrong and the maker did nothing wrong. | Flow 4; maker reflection, also 2026-12-07 assignment 5 | none yet |
