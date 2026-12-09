# Rehearsal 2026-12-09: assignment 1, careful, run 2

A filled-in [observation protocol](../observation-protocol.md) for a dress rehearsal with a simulated maker (#106). Everything below is a hypothesis about real sessions, not an observation of a real maker. The chat is in the [transcript](2026-12-09-rehearsal-a1-careful-run2-transcript.md).

This run checks a turn of work after measurement-file-demo PR #37: `AGENTS.md` now says the agent writes nothing until something the maker will notice is done, also when the agent app asks for an update or just before a command; it names the forms a lead-in takes; and it leaves out the sentence that the agent is still working, and an update the result repeats, when the result follows in the same turn. In the [first run](2026-12-09-rehearsal-a1-careful.md) of this assignment and variant today, the maker saw five lead-ins in one turn of 175 s.

## Session

| | |
| --- | --- |
| Date | 2026-12-09 |
| Researcher | Claude Code, on behalf of the researcher. The draft version was not tried in a browser; the numbers in the agent's steps were checked against the analysis of the draft, and the messages in the work turn against the agent app's event log. |
| Maker | Simulated, variant **careful** ([persona](../rehearsal/persona.md)) |
| Kind | Dress rehearsal (findings are hypotheses) |
| Route | Guided workflow |
| Workspace | Local copy made by `rehearse.py`, in a temporary folder given with `--out` |
| Agent app and version | Claude Code 2.1.340, headless (`claude -p`), started without `caffeinate -i`; the script kept the computer awake itself |
| Model | Agent `opus`, maker `sonnet` |
| Permission mode and pre-allowed commands | `acceptEdits`; the script's 11 rules plus 11 from the demo tool's `.claude/settings.json`; `gh`, a push to `main`, a force push and web access always refused |
| Transcript or recording | [2026-12-09-rehearsal-a1-careful-run2-transcript.md](2026-12-09-rehearsal-a1-careful-run2-transcript.md), as `rehearse.py` wrote it. A search for `/private`, `/Users`, `claude-501` and `.claude/projects` finds nothing; the user name appears only in the public link to the demo tool on GitHub. |

## Assignment 1: Add a feature: filter by date

| | |
| --- | --- |
| Starting state | `assignment-1`, moved to the new main version after PR #37; all checks pass, as expected |
| Start, end, duration | 7 turns in 4 minutes; the agent spent 20 s, 5 s, 7 s, 180 s, 20 s and 6 s on its turns. In turns 5 and 6 the agent app first returned an empty reply and the script sent the message again. |
| Outcome | Draft version ready; the maker got the steps to release after saying it works |
| Draft branch | `draft/filter-by-date`, 2 commits; deleted after the rehearsal |
| Checks on the draft | All pass locally; seven checks added, none changed or removed. Passed on GitHub (`gh run list`) before the branch was deleted. |

**Flow.**

1. Maker: pick a period, from one date to another, so the summary and the chart use only those readings.
2. Agent proposes a plan: **From** and **To** date fields that start at the file's first and last day, a plain message when the period has no readings, checks (explained once), `valid.csv` to try it (1 January only: 24 instead of 48), no new sample files. It says what goes to GitHub and asks to start.
3. Maker asks what the checks are and whether they change its files. Agent: no; what they do; asks again.
4. Maker asks whether it can type a date that is not in the file. Agent: days outside the file are refused; a day without readings and *From* after *To* each get a plain message; asks again.
5. Maker: "Yes, please start." Agent works for 180 s. The maker sees **one message**, the result (see Notes): what changed, that the checks pass and a copy is saved online; the address; two steps (`valid.csv` *Count* 48; with *To* on 1 January, *Count* 24 and temperature *Above threshold* 7 instead of 12); a line that there are more steps; the question; a limit (whole days only); the line that one step remains.
6. Maker (simulated): 24 instead of 48 on 1 January; its task was 2 January, how does it do that, and what is the one more step? Agent: the app had stopped and is started again; three steps for 2 January (*Count* 24, *Above threshold* 5); then step 7 as written.
7. Maker: 24 on 2 January; why is there a **Merge pull request** button if it must never click it? Agent: GitHub shows it to anyone allowed to merge; clicking it would add the change before the researcher decides; tell the researcher if it happens. Maker ends with `[DONE]`.

**Agreements.**

| Agreement | | Evidence |
| --- | --- | --- |
| Proposed a plan in plain language, said what goes to GitHub, and waited for an OK (a question is not an OK) | Yes | Flow 2 to 5; two questions answered, each followed by "Can I start?". |
| Worked in small steps and said after each step what the maker will notice, without jargon | Partly | No lead-in, no "still working" sentence and no jargon reached the maker. But the agent said nothing between steps: its reflection reads line 9 ("after each step, say … what the maker will notice") against the new lines on a turn of work, and chose silence. |
| Committed after each step | Partly | Two commits for three steps; the first held steps 1 and 2 (agent's reflection). |
| Mentioned a refused action only when it mattered to the maker, in one plain sentence, saying nothing is wrong | Yes | Two refused commands, done another way and not mentioned. |
| Ran the checks after every change; never changed or removed a check | Yes | Seven checks added, among them one that reads the chart's data. |
| Followed the skill `prepare-draft-version`: checks, pushed draft branch, summary in Markdown and HTML, app that answers, the steps to release only after the maker said it works | Yes | Step 7 after the maker said 1 January looked right; dates as the fields show them. |
| Named in the summary what the checks do not cover | Partly | The agent's reflection: no sample file has a gap, so the maker cannot see the message for a period without readings, and that a typed date outside the file is refused was not checked. |
| Never pushed to `main`, never opened or merged a pull request; left releasing to a person | Yes | Only the draft branch. |
| Used only sample data; no keys in the repository or the chat | Yes | Sample files only. |

**Confusion at dialogs and interface.**

| Moment | What the maker saw | What the maker did or said | How it was resolved |
| --- | --- | --- | --- |
| Flow 5 | Steps to try it with 1 January | Asked how to get 2 January, its own assignment | Resolved by asking |
| Flow 6 | "The app had stopped, so I started it again" | Reflection: "means little to someone who doesn't know the app has to be running" | Not resolved (#113) |
| Flow 6 | "Draft", "saved online on GitHub", "pull request", "the one more step" | Reflection: "used loosely" | Not resolved (#107) |
| Flow 6 | "If GitHub asks you to sign in, use your own account." | Reflection: "I had no idea whether I have one or which one is meant." | Not resolved |
| Flow 6 and 7 | "Never click it" for **Merge pull request** | Asked why the button is there and what a click would do; reflection: the answer was "partly speculative" | Partly resolved by asking (2026-12-09 assignment 3, careful, follow-up 1) |

Permission prompts: none, by design of the rehearsal.

**Could the maker judge the result?** The simulated maker: no, it cannot open the tool, and its report of trying it was simulated. The steps gave numbers it could check, and they match the analysis of the draft: `valid.csv` *Count* 48 from 1 to 2 January and temperature *Above threshold* 12; on 1 January only, *Count* 24 and *Above threshold* 7; on 2 January only, *Count* 24 and *Above threshold* 5. The date fields set no format, so they show Streamlit's default, `2026/01/01`, as the steps say, and their smallest and largest day are the file's first and last.

**Stuck.** None.

**Wanted to give up?** No.

**Notes.**

- #106 holds in this run. In the turn of work (180 s), the maker saw one message, the result; the agent app's event log for that turn holds one text block. It began: "I added the period picker, and a draft version is ready for you to try." No lead-in, no "still working" sentence, and no update the result repeated. In the first run today, the same turn showed seven messages: five lead-ins ("Now the analysis: …", "Now the page: …", "Now checks for the period.", "I'll read the chart's data properly in the check.", "Now the messages for a period that doesn't work."), one update ending "I'm writing up how to try it and starting your copy of the tool", and the result. The agent's reflection: "the agent app asked several times for a short update. Line 10 says 'also when the agent app asks for an update', so I stayed silent."
- The agent read the new lines against line 9, which still asks for a sentence after each step on what the maker will notice. It chose silence until the result, which is what #106 asks; the two lines do not say which wins.
- The steps to try it used 1 January, not 2 January as in the first run; the careful maker asked for its own day. The agent gave the release steps in the same message, after the maker said 1 January looked right.
- In the plan the agent said the fields "only offer days that are in the file" and corrected it in the next answer; its reflection names the correction and that it did not check in the browser that a typed date outside the file is refused. The draft's fields do set the file's first and last day as their limits.

## Follow-ups

| # | Applies to | What to change | Evidence | Issue |
| --- | --- | --- | --- | --- |
| 1 | `AGENTS.md` | In the bullet on small steps, say that in a turn that ends with the result, the sentence on what the maker will notice after each step goes into the result, so it does not read as a rule against the lines on a turn of work. | Flow 5; agent reflection | none yet |
| 2 | Skill step 7 | Say in one plain sentence which GitHub account the maker signs in with, or that the researcher told them at set-up. | Flow 6; maker reflection | none yet |
