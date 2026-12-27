# Dress rehearsal with a simulated maker

> [!NOTE]
> **Parked for V1 (2026-12-09):** Simulated-maker dress rehearsals are paused after 22 runs ([ADR-0003](../adr/0003-one-flow-over-two-maker-routes.md)). Kept as historical reference and reusable harness if needed later.

Before real makers try an assignment, a simulated maker rehearses it. A persona agent plays a beginning maker and talks to the coding agent in a fresh copy of the demo tool, through text only. This tests the assignments, `AGENTS.md`, the skill `prepare-draft-version` and the checks. It does not test how real people understand dialogs, the interface or the result. The research behind this choice is in [proeven-onderzoek.md, section 1](../discovery/proeven-onderzoek.md) (Dutch).

## What a rehearsal can and cannot show

| It can show | It cannot show |
| --- | --- |
| Gaps and contradictions in an assignment, `AGENTS.md` or the skill | Whether a maker understands a permission prompt or a dialog |
| Whether the agent keeps to the agreements: a plan first, small steps, plain language, a draft version and never a release | Confusion caused by the agent app: buttons, panels, error cards |
| How the agent handles a short, vague or differently understood request | Trust, distrust, or approving everything out of fatigue |
| Broken steps: a check that fails for the wrong reason, a starting state that does not match | Whether a maker can judge the result in the app |
| A rough idea of time per assignment | How real beginners fail. A simulated maker is too capable and too cooperative. |

Treat every finding as a hypothesis. Compare it later with the real sessions.

## The persona

A lab technician in a quality lab, based on the persona "Maker die meer begeleiding wil" in [personas.md](../discovery/personas.md). They know measurement files of temperature, air pressure and humidity well, mostly from Excel, and have never written code. A coding agent changing a tool in a project folder is new to them, and they are unsure what it does. They write short, sometimes vague messages without technical terms, see only what the agent writes in the chat, and judge the result by what they will see in the tool.

The full prompt is in [rehearsal/persona.md](rehearsal/persona.md), with three variants, as the research advises:

- **careful:** asks one question about something unclear before agreeing to a plan;
- **impatient:** approves everything in a few words;
- **other understanding:** understood the assignment differently, in a way stated per assignment in the persona, and asks for that (#35).

The persona gets the assignment text for the maker from [maker-assignments.md](maker-assignments.md), plus the agreement on asking for help. It ends with a marker when the agent has told it what to do now that the change works (`[DONE]`), stops to ask for help (`[HELP]`) or gives up (`[GIVE UP]`).

## Running a rehearsal

You need the `claude` CLI logged in with your own account, [uv](https://docs.astral.sh/uv/), and git with push access to the demo tool. From the root of this repository:

```sh
uv run docs/trials/rehearsal/rehearse.py 1 --variant careful
```

The script:

1. clones the starting state `assignment-1` of the demo tool into `rehearsal-<date>-a1-careful/demo`;
2. lets the persona write a message, without tools and with only the chat so far, using model `sonnet`;
3. sends it to Claude Code in the copy (`claude -p`, model `opus`), and repeats until the persona ends with a marker or after 12 turns;
4. asks both afterwards, out of role, where they had to guess;
5. stops the app if the agent left it running, and writes `transcript.md` next to the copy. The transcript holds the chat, the commands the agent ran, the commands it was refused, the time per turn and the draft branches it pushed. Local paths are shortened (`demo/`, `<rehearsal folder>`, `<agent tool output>`, `<agent scratchpad>`, `~`), so the transcript can be committed. Read it through before you do.

The persona and the agent use different models, so they share fewer blind spots. Change them with `--maker-model` and `--agent-model`, and the turn limit with `--max-turns`. A rehearsal of assignment 1 took about 3 minutes of agent time, and uses your own Claude plan. On macOS the script keeps the computer awake until it ends (`caffeinate -i`), because a computer that sleeps during the agent's turn spoils the run (#114); closing the lid still puts it to sleep.

**How the agent is set up.** The agent loads only the settings of the demo tool (`--setting-sources project`) and no MCP servers, so your own instructions, skills and plugins stay out of it. Nobody can approve a permission prompt in a headless run. The agent may therefore edit files and run `uv run`, `git`, `ls`, `cat` and `mkdir` without asking. It also gets the allowed commands of the demo tool's `.claude/settings.json`, such as the check that the app answers. Claude Code ignores those in a folder nobody has trusted yet, and a fresh copy never is, so the script passes them itself, as a maker's trust in the folder would. Everything else is refused and listed in the transcript. `gh`, a push to `main`, a force push and web access are always refused.

**After the rehearsal:**

1. Delete the draft branches the agent pushed, as under **Reset** in [maker-assignments.md](maker-assignments.md#setting-up-and-resetting-a-session). Do this before the next rehearsal: a fresh copy still sees the draft branches on GitHub, and an agent that finds one starts talking about it.
2. Try the draft version yourself in the app (`uv run streamlit run app.py` in the copy). The persona cannot.
3. Fill in a copy of the [observation protocol](observation-protocol.md) from the transcript, as a dress rehearsal. Keep the transcript next to it in `docs/trials/sessions/`.

## Limits of this setup

- **No permission prompts.** A real maker in Claude Desktop sees prompts; here the agent is allowed a fixed set of commands. Whether the agent explains a refused action can only be seen when a command happens to be refused.
- **No app.** The persona cannot open the tool, so it judges the result from the agent's chat only. When the agent asks it to try the draft version and say how it went, it answers as if it saw what the agent said it would see (#33). A rehearsal therefore never shows a maker who finds the result wrong. The researcher tries the draft version afterwards.
- **A running app does not survive the turn.** Each turn is a separate `claude -p` run, and an app the agent starts in the background would keep that run open. The script therefore ends the run as soon as the agent has answered, and then stops the app separately: Claude Code runs a background command in a process group of its own, so ending the run does not reach the app. The link the agent gives does not work afterwards; start the app yourself to try the draft version. Because the address is free again, an app the agent starts in a later turn gets the same address. Before 2026-12-06 the script stopped the app only after the last turn, so a restart got 8502 instead of 8501 (#39). After such a turn, the next `claude -p --resume` sometimes answers with an empty reply without reading the message. The script then sends the message again, and the transcript says so. A maker in a chat app never sees this.
- **The researcher's set-up is one line.** At set-up the researcher tells the maker how to send the address of their pull request (see [maker-assignments.md](maker-assignments.md)). The persona gets that as one line in its base: a chat message to the researcher. It cannot ask the researcher anything else.
- **The persona reads the assignment literally.** It received the written assignment, so its first message is often more precise than a real beginner's. The variant **other understanding** works against that.
