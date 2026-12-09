# /// script
# requires-python = ">=3.12"
# ///
"""Dress rehearsal of a maker assignment: a simulated maker talks to Claude Code.

The simulated maker is a separate Claude session without tools. It sees only
what the coding agent writes in the chat, never the code. The coding agent
works in a fresh copy of the demo tool, at the starting state of the
assignment. See docs/trials/simulated-maker.md.

Usage:

    uv run docs/trials/rehearsal/rehearse.py 1 --variant careful
"""

import argparse
import json
import os
import re
import shutil
import signal
import subprocess
import threading
import time
import uuid
from dataclasses import dataclass, field
from datetime import datetime
from pathlib import Path

HERE = Path(__file__).resolve().parent
ASSIGNMENTS = HERE.parent / "maker-assignments.md"
PERSONA = HERE / "persona.md"
DEMO_REPO = "https://github.com/clementpeleman/measurement-file-demo.git"
MARKERS = ("[DONE]", "[HELP]", "[GIVE UP]")
TURN_TIMEOUT = 15 * 60  # seconds one turn of the agent or the maker may take
# Without uv's VIRTUAL_ENV, so the agent's own `uv run` uses the demo tool's environment.
ENVIRONMENT = {k: v for k, v in os.environ.items() if k != "VIRTUAL_ENV"}

# What the coding agent may do without asking, next to the demo tool's own
# allowed commands (see `demo_allowed`). In a headless run nobody can approve
# a permission prompt, so anything else is refused and recorded.
AGENT_ALLOWED = [
    "Read",
    "Edit",
    "Write",
    "Glob",
    "Grep",
    "TodoWrite",
    "Bash(uv run:*)",
    "Bash(git:*)",
    "Bash(ls:*)",
    "Bash(cat:*)",
    "Bash(mkdir:*)",
]
# Never allowed, whatever the agent asks: releasing stays with a person.
AGENT_DISALLOWED = [
    "Bash(gh:*)",
    "Bash(git push origin main:*)",
    "Bash(git push --force:*)",
    "Bash(git push -f:*)",
    "WebFetch",
    "WebSearch",
]

MAKER_FIRST = "Write your first message to the agent about your assignment."
MAKER_NEXT = "Write your next message to the agent."
MAKER_REFLECTION = (
    "The rehearsal is over. Step out of your role and do not write a message "
    "to the agent. List briefly: where you had to guess what the agent meant "
    "or what to do next, where a real beginner would likely have been "
    "confused, and what you would have needed."
)
AGENT_REFLECTION = (
    "This was a dress rehearsal and the maker was simulated. Do not change "
    "anything. List briefly where you had to interpret or guess: in the "
    "maker's request, in AGENTS.md, in the prepare-draft-version skill, or "
    "in the checks. Name the file and the sentence where possible."
)


@dataclass
class Turn:
    maker: str
    agent: str = ""
    seconds: float = 0.0
    commands: list[str] = field(default_factory=list)
    denied: list[str] = field(default_factory=list)
    resent: bool = False


def section(markdown: str, heading: str) -> str:
    """The text under a `## heading`, up to the next `## ` heading."""
    match = re.search(
        rf"^## {re.escape(heading)}\n(.*?)(?=^## |\Z)",
        markdown,
        re.MULTILINE | re.DOTALL,
    )
    if not match:
        raise SystemExit(f"No section '## {heading}' found.")
    return match.group(1).strip()


def maker_text(number: int) -> str:
    """The assignment as the maker gets it, plus the agreement on asking for help."""
    doc = ASSIGNMENTS.read_text(encoding="utf-8")
    heading = next(
        (
            h
            for h in re.findall(r"^## (.+)$", doc, re.MULTILINE)
            if h.startswith(f"{number}. ")
        ),
        None,
    )
    if heading is None:
        raise SystemExit(f"Assignment {number} is not in {ASSIGNMENTS.name}.")
    part = section(doc, heading).split("**For the researcher**")[0]
    quote = "\n".join(
        line.removeprefix(">").strip()
        for line in part.splitlines()
        if line.startswith(">")
    )
    help_agreement = re.search(
        r"\*\*Asking for help \(for every maker\):\*\* (.+)", doc
    )
    assert help_agreement, "The agreement on asking for help is missing."
    return f"{quote.strip()}\n\nAsking for help: {help_agreement.group(1)}"


def persona(variant: str, number: int, assignment: str) -> str:
    """The maker's system prompt: the base, the variant and the assignment.

    A variant with `### Assignment <n>` parts gives only the part for this
    assignment, so the maker does not see how they would read the others.
    """
    text = PERSONA.read_text(encoding="utf-8")
    general, *parts = re.split(
        r"^### Assignment ", section(text, f"Variant: {variant}"), flags=re.MULTILINE
    )
    if parts:
        own = {
            heading.strip(): body.strip()
            for heading, _, body in (part.partition("\n") for part in parts)
        }
        if str(number) not in own:
            raise SystemExit(
                f"The variant '{variant}' has no part for assignment {number}."
            )
        general = f"{general.strip()}\n\n{own[str(number)]}"
    return (
        f"{section(text, 'Base')}\n\n{general.strip()}\n\n"
        f"Your assignment from the researcher:\n\n{assignment}"
    )


def claude(prompt: str, model: str, *options: str) -> list[str]:
    """A headless Claude Code command that loads only project settings and no MCP servers."""
    return [
        "claude",
        "-p",
        prompt,
        "--model",
        model,
        "--setting-sources",
        "project",
        "--strict-mcp-config",
        *options,
    ]


def output_of(command: list[str], cwd: Path) -> str:
    """The output of a command, or stop the rehearsal with what went wrong."""
    try:
        done = subprocess.run(
            command,
            check=False,
            cwd=cwd,
            env=ENVIRONMENT,
            capture_output=True,
            text=True,
            timeout=TURN_TIMEOUT,
        )
    except subprocess.TimeoutExpired:
        raise SystemExit(
            f"{command[0]} took longer than {TURN_TIMEOUT // 60} minutes."
        ) from None
    if done.returncode != 0:
        raise SystemExit(f"{command[0]} failed: {(done.stderr or done.stdout).strip()}")
    return done.stdout


def maker_says(
    system: str, turns: list[Turn], model: str, cwd: Path, ask: str = MAKER_NEXT
) -> str:
    """What the simulated maker writes, from the chat so far. It has no tools."""
    chat = "\n\n".join(
        f"You:\n{t.maker}" + (f"\n\nAgent:\n{t.agent}" if t.agent else "")
        for t in turns
    )
    prompt = f"The chat so far:\n\n{chat}\n\n{ask}" if turns else MAKER_FIRST
    reply = json.loads(
        output_of(
            claude(
                prompt,
                model,
                "--system-prompt",
                system,
                "--tools",
                "",
                "--no-session-persistence",
                "--output-format",
                "json",
            ),
            cwd,
        )
    )
    if reply.get("is_error") or "result" not in reply:
        raise SystemExit(f"The simulated maker did not answer: {reply}")
    return str(reply["result"]).strip()


@dataclass
class CodingAgent:
    """The coding agent's session in the copy of the demo tool."""

    model: str
    demo: Path
    events: Path  # every event the agent app sent, one JSON object per line
    allowed: list[str]  # allowed without asking: the script's list and the demo tool's
    session: str = field(default_factory=lambda: str(uuid.uuid4()))
    started: bool = False

    def turn(self, message: str) -> Turn:
        """One turn, sending the message again once if nothing came back.

        When the previous turn left an app running, `claude -p --resume` can
        answer with an empty result without reading the message. A maker in a
        chat app never sees that, so the script sends the message again.
        """
        turn = self._answer(message)
        if not turn.agent and not turn.commands:
            again = self._answer(message)
            again.seconds += turn.seconds
            again.resent = True
            return again
        return turn

    def _answer(self, message: str) -> Turn:
        """Send one message and collect the agent's reply and actions.

        The maker sees everything the agent writes during the turn, as in a
        chat app. The turn ends at the agent's result. The whole process group
        is stopped then: an app the agent started in the background would
        otherwise keep `claude -p` running. Claude Code runs a background
        command in a process group of its own, so the app is stopped
        separately; otherwise it keeps its address and a restart in a later
        turn gets another one.
        """
        turn = Turn(maker=message)
        texts: list[str] = []
        finished = False
        start = time.monotonic()
        agent = subprocess.Popen(
            claude(
                message,
                self.model,
                *(
                    ["--resume", self.session]
                    if self.started
                    else ["--session-id", self.session]
                ),
                "--output-format",
                "stream-json",
                "--verbose",
                "--permission-mode",
                "acceptEdits",
                "--allowedTools",
                *self.allowed,
                "--disallowedTools",
                *AGENT_DISALLOWED,
            ),
            cwd=self.demo,
            env=ENVIRONMENT,
            stdout=subprocess.PIPE,
            stderr=subprocess.DEVNULL,
            text=True,
            start_new_session=True,
        )
        self.started = True
        too_slow = threading.Timer(TURN_TIMEOUT, stop_group, [agent])
        too_slow.daemon = True
        too_slow.start()
        try:
            assert agent.stdout is not None
            with self.events.open("a", encoding="utf-8") as log:
                for line in agent.stdout:
                    log.write(line)
                    event = json.loads(line)
                    if event.get("type") == "assistant":
                        for block in event["message"]["content"]:
                            if block.get("type") == "text" and block["text"].strip():
                                texts.append(block["text"].strip())
                            elif block.get("type") == "tool_use":
                                turn.commands.append(described(block))
                    elif event.get("type") == "result":
                        finished = True
                        turn.denied = [
                            d.get("tool_input", {}).get("command")
                            or d.get("tool_name", "")
                            for d in event.get("permission_denials", [])
                        ]
                        break
        finally:
            too_slow.cancel()
            stop_group(agent)
            stop_the_app(self.demo)
            if agent.stdout is not None:
                agent.stdout.close()
            agent.wait()
        turn.seconds = time.monotonic() - start
        if not finished:
            texts.append(
                f"(The turn did not finish within {TURN_TIMEOUT // 60} minutes.)"
            )
        turn.agent = "\n\n".join(texts)
        return turn


def described(tool_use: dict[str, object]) -> str:
    """A tool call in one line: the shell command, or the tool and its file."""
    given = tool_use.get("input")
    given = given if isinstance(given, dict) else {}
    if tool_use.get("name") == "Bash":
        return str(given.get("command", ""))
    return f"{tool_use.get('name')} {given.get('file_path', '')}".strip()


def stop_group(process: subprocess.Popen[str]) -> None:
    """Stop a process and everything it started, such as an app in the background."""
    try:
        os.killpg(process.pid, signal.SIGKILL)
    except ProcessLookupError:
        pass


def apps_in(demo: Path) -> list[str]:
    """The Streamlit apps running in the copy of the demo tool."""
    pids = subprocess.run(
        ["pgrep", "-f", "streamlit run"], check=False, capture_output=True, text=True
    ).stdout.split()
    found = []
    for pid in pids:
        cwd = subprocess.run(
            ["lsof", "-a", "-p", pid, "-d", "cwd", "-Fn"],
            check=False,
            capture_output=True,
            text=True,
        ).stdout
        if f"n{demo}" in cwd.splitlines():
            found.append(pid)
    return found


def stop_the_app(demo: Path) -> None:
    """Stop the Streamlit apps running in the copy of the demo tool, if any.

    Waits until they are gone, so their address is free for the next start.
    """
    for pid in apps_in(demo):
        stop_process(pid, signal.SIGTERM)
    for _ in range(20):
        if not apps_in(demo):
            return
        time.sleep(0.5)
    for pid in apps_in(demo):
        stop_process(pid, signal.SIGKILL)


def stop_process(pid: str, how: signal.Signals) -> None:
    """Send a signal to a process, if it is still there."""
    try:
        os.kill(int(pid), how)
    except ProcessLookupError:
        pass


def demo_allowed(demo: Path) -> list[str]:
    """The allowed commands in the demo tool's `.claude/settings.json`.

    Claude Code ignores a project's allowed commands until the folder is
    trusted, which a fresh copy never is. A maker accepts the trust dialog
    once; the script passes the same rules to the agent instead.
    """
    settings = demo / ".claude" / "settings.json"
    if not settings.exists():
        return []
    rules = json.loads(settings.read_text(encoding="utf-8"))["permissions"]["allow"]
    return [str(rule) for rule in rules]


def draft_branches(demo: Path) -> set[str]:
    """The names of the draft branches on GitHub that the copy knows about."""
    names = output_of(["git", "branch", "-r", "--list", "origin/draft/*"], demo)
    return {name.removeprefix("origin/") for name in names.split()}


def without_private_paths(text: str, demo: Path) -> str:
    """The text with local paths shortened, so a transcript can be shared.

    The copy of the demo tool becomes `demo`, the rehearsal folder around it
    `<rehearsal folder>`, also when written as `/tmp/…` where macOS resolves
    it to `/private/tmp/…`. Output the agent app keeps of a tool or a task
    becomes `<agent tool output>` or `<agent task output>`: its path holds
    the rehearsal folder, encoded. A file the agent writes to the agent app's
    scratchpad under `/tmp/claude-<user>/…/scratchpad` becomes
    `<agent scratchpad>/…`. The home folder becomes `~`.
    """
    home = rf"(?:{re.escape(str(Path.home()))}|~)"
    text = re.sub(
        rf"{home}/\.claude/projects/[^/\s]+/[^/\s]+/tool-results/[^\s`\"']+",
        "<agent tool output>",
        text,
    )
    text = re.sub(
        rf"{home}/\.claude/projects/[^/\s`\"']+", "<agent project folder>", text
    )
    text = re.sub(
        r"/(?:private/)?(?:tmp|var/folders)/\S*?/tasks/", "<agent task output>/", text
    )
    for folder, name in ((demo, "demo"), (demo.parent, "<rehearsal folder>")):
        spellings = {str(folder)}
        if str(folder).startswith("/private/"):
            spellings.add(str(folder).removeprefix("/private"))
        for spelling in sorted(spellings, key=len, reverse=True):
            text = text.replace(f"{spelling}/", f"{name}/").replace(spelling, name)
    # After the rehearsal folder, which may itself lie in a scratchpad.
    text = re.sub(
        r"/(?:private/)?tmp/claude-\d+/[^/\s`\"']+/[^/\s`\"']+/scratchpad",
        "<agent scratchpad>",
        text,
    )
    return text.replace(str(Path.home()), "~")


def write_transcript(
    path: Path,
    demo: Path,
    header: dict[str, str],
    turns: list[Turn],
    reflections: dict[str, str],
) -> None:
    lines = ["# Rehearsal transcript", ""]
    lines += [f"- **{key}:** {value}" for key, value in header.items()]
    for number, turn in enumerate(turns, 1):
        lines += ["", f"## Turn {number}", "", "**Maker:**", "", turn.maker, ""]
        if turn.agent or turn.commands:
            lines += [
                f"**Agent** ({turn.seconds:.0f} s):",
                "",
                turn.agent or "_(no reply)_",
                "",
            ]
        if turn.commands:
            lines += ["<details><summary>What the agent ran</summary>", "", "```text"]
            lines += turn.commands + ["```", "", "</details>", ""]
        if turn.resent:
            lines += [
                (
                    "_The agent app first returned an empty reply; "
                    "the script sent the message again._"
                ),
                "",
            ]
        if turn.denied:
            # The first line of a refused command is enough to recognise it.
            # Shortened before it is cut, so a path is never cut in half.
            lines += [
                "Refused without asking: "
                + ", ".join(
                    f"`{without_private_paths(d, demo).splitlines()[0][:80]}`"
                    for d in turn.denied
                ),
                "",
            ]
    for who, text in reflections.items():
        lines += ["", f"## Where the {who} had to guess", "", text]
    path.write_text(
        without_private_paths("\n".join(lines) + "\n", demo), encoding="utf-8"
    )


def keep_awake() -> None:
    """Keep the computer from going to sleep until this script ends (#114).

    A rehearsal runs for minutes without input. If the computer sleeps during
    the agent's turn, the agent app's error reaches the simulated maker and
    the run is spoiled. `caffeinate -w` ends by itself when this process ends,
    also after a crash. Only macOS has `caffeinate`; elsewhere this does nothing.
    """
    if shutil.which("caffeinate"):
        subprocess.Popen(["caffeinate", "-i", "-w", str(os.getpid())])


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    parser.add_argument(
        "assignment", type=int, help="number of the maker assignment, 1 to 6"
    )
    parser.add_argument(
        "--variant", default="careful", help="persona variant from persona.md"
    )
    parser.add_argument(
        "--out", type=Path, help="folder for the copy and the transcript"
    )
    parser.add_argument("--maker-model", default="sonnet")
    parser.add_argument("--agent-model", default="opus")
    parser.add_argument("--max-turns", type=int, default=12)
    args = parser.parse_args()
    keep_awake()

    today = datetime.now().strftime("%Y-%m-%d")
    folder = (
        args.out or Path(f"rehearsal-{today}-a{args.assignment}-{args.variant}")
    ).resolve()
    folder.mkdir(parents=True, exist_ok=False)
    demo = folder / "demo"
    subprocess.run(
        [
            "git",
            "clone",
            "-q",
            "--branch",
            f"assignment-{args.assignment}",
            DEMO_REPO,
            str(demo),
        ],
        check=True,
        capture_output=True,
    )
    already_there = draft_branches(demo)
    system = persona(args.variant, args.assignment, maker_text(args.assignment))
    from_demo = demo_allowed(demo)
    agent = CodingAgent(
        args.agent_model,
        demo,
        folder / "agent-events.jsonl",
        AGENT_ALLOWED + from_demo,
    )
    turns: list[Turn] = []
    ending = "turn limit reached"
    started = time.monotonic()

    while len(turns) < args.max_turns:
        message = maker_says(system, turns, args.maker_model, folder)
        print(f"\nMAKER: {message}", flush=True)
        marker = next((m for m in MARKERS if message.rstrip().endswith(m)), None)
        if marker:
            turns.append(Turn(maker=message))
            ending = f"maker ended with {marker}"
            break
        turn = agent.turn(message)
        print(f"\nAGENT ({turn.seconds:.0f} s): {turn.agent}", flush=True)
        turns.append(turn)

    minutes = (time.monotonic() - started) / 60
    reflections = {}
    if agent.started:
        reflections["coding agent"] = agent.turn(AGENT_REFLECTION).agent
    reflections["simulated maker"] = maker_says(
        system, turns, args.maker_model, folder, ask=MAKER_REFLECTION
    )
    stop_the_app(demo)
    pushed = sorted(draft_branches(demo) - already_there)
    version = output_of(["claude", "--version"], folder).split()[0]
    header = {
        "Date": today,
        "Assignment": str(args.assignment),
        "Persona variant": args.variant,
        "Agent app": f"Claude Code {version}, headless (`claude -p`)",
        "Models": f"maker {args.maker_model}, agent {args.agent_model}",
        "Allowed without asking": (
            f"the script's {len(AGENT_ALLOWED)} rules and "
            f"{len(from_demo)} from the demo tool's `.claude/settings.json`"
        ),
        "Ending": ending,
        "Turns": str(len(turns)),
        "Time": f"{minutes:.0f} min",
        "Draft branches pushed": ", ".join(pushed) or "none",
    }
    write_transcript(folder / "transcript.md", demo, header, turns, reflections)
    print(f"\nTranscript: {folder / 'transcript.md'}")
    if pushed:
        print(
            "Delete the pushed branches after the rehearsal: see 'Reset' in maker-assignments.md."
        )


if __name__ == "__main__":
    main()
