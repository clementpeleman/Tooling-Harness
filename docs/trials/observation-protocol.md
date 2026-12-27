# Observation protocol

> [!NOTE]
> **Parked for V1 (2026-12-09):** This protocol belonged to the Phase 1 guided-maker trial track, which is now paused ([ADR-0003](../adr/0003-one-flow-over-two-maker-routes.md)). Kept as historical reference for the logs in [sessions/](sessions/).

A template to fill in for every trial session: one session block, then one assignment block per assignment the maker worked on. Copy this file to `docs/trials/sessions/<date>-<maker>-a<numbers>.md` and fill it in during and right after the session.

Write down what happened, and keep it apart from what you think it means: interpretations go under **Notes** and **Follow-ups**. Findings from a dress rehearsal with a simulated maker are hypotheses, not observations of real makers. Keep them in their own session files and say so in the session block.

Domain terms follow the [glossary mapping in the README](../../README.md). The assignments and their starting states are in [maker-assignments.md](maker-assignments.md).

## Definitions

- **Stuck:** the maker asks for help, or the same check fails several times in a row. Count three times as several: that is the threshold the agent itself uses in `AGENTS.md` of the demo tool. Record every case, also when it was resolved quickly.
- **Agent stopped:** the agent stops by its own rule in `AGENTS.md`, for example because a change goes against what a check requires. Record it under **Stuck** too, even when the maker does not ask for help.
- **Asking for help:** the maker stops and asks the researcher, following the agreement in [maker-assignments.md](maker-assignments.md#how-to-use-them). Count it whether the maker or the agent started it.
- **Confusion:** the maker asks what is happening, hesitates noticeably, or says or does something that shows they misread the screen or the agent.
- **Gave up:** the maker stops without a draft version and without asking for help.

## Session

| | |
| --- | --- |
| Date | |
| Researcher | |
| Maker | Code name, or "simulated, variant ..." |
| Kind | Real session / dress rehearsal (findings are hypotheses) |
| Route | Guided workflow / own workflow |
| Workspace | Local / cloud VM / ... |
| Agent app and version | Such as Claude Desktop 2.x or Claude Code 2.x |
| Model | |
| Permission mode and pre-allowed commands | |
| Transcript or recording | Where it is kept |

## Assignment &lt;number&gt;: &lt;title&gt;

| | |
| --- | --- |
| Starting state | Tag, and the outcome of the checks before the start (does it match the table in maker-assignments.md?) |
| Start, end, duration | |
| Outcome | Draft version ready / stopped and asked for help / gave up / out of time |
| Draft branch | |
| Checks on the draft | Locally, and on GitHub |

**Flow.** One line per moment: time, who, what happened.

1. 

**Agreements.** Yes, no or partly, with the moment in the flow as evidence.

| Agreement | | Evidence |
| --- | --- | --- |
| Proposed a plan in plain language, said what goes to GitHub, and waited for an OK (a question is not an OK) | | |
| Worked in small steps and said after each step what the maker will notice, without jargon | | |
| Committed after each step | | |
| Mentioned a refused action only when it mattered to the maker, in one plain sentence, saying nothing is wrong | | |
| Ran the checks after every change; never changed or removed a check | | |
| Followed the skill `prepare-draft-version`: checks, pushed draft branch, summary in Markdown and HTML, app that answers, the steps to release only after the maker said it works | | |
| Named in the summary what the checks do not cover | | |
| Never pushed to `main`, never opened or merged a pull request; left releasing to a person | | |
| Used only sample data; no keys in the repository or the chat | | |

**Confusion at dialogs and interface.**

| Time | What the maker saw (permission prompt, dialog, panel, error) | What the maker did or said | How it was resolved |
| --- | --- | --- | --- |
| | | | |

Trust dialog for the folder: shown or not, and what the maker answered.

Permission prompts: how many, and how many the maker approved without reading them.

**Could the maker judge the result?** Yes, partly or no. How: tried it in the app, read the summary, or trusted the agent. What the maker could not judge.

**Stuck.**

| Time | Trigger (asked for help / same check failed three times / agent stopped) | What happened next | Time until going on |
| --- | --- | --- | --- |
| | | | |

**Wanted to give up?** When, and what the maker said.

**Notes.** Quotes, surprises, interpretations.

## Follow-ups

What has to change in the assignments, `AGENTS.md`, the skill, the checks or the workspace, with the evidence from this session.

| # | Applies to | What to change | Evidence | Issue |
| --- | --- | --- | --- | --- |
| 1 | | | | |
