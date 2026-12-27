# Findings from building the demo tool

> [!NOTE]
> **Status (Dec 2026):** The Phase 1 guided-maker trials (#9, #10) referenced below were parked by [ADR-0003](../adr/0003-one-flow-over-two-maker-routes.md) (archived at tag [`archive/phase1-trials`](https://github.com/clementpeleman/Tooling-Harness/tree/archive/phase1-trials)). [measurement-file-demo](https://github.com/clementpeleman/measurement-file-demo) now serves as a V1 starter template and test fixture, and the enforcement and Streamlit `AppTest` lessons below directly inform the V1 Gate ([gate-scanners.md](../research/gate-scanners.md)).

What building the demo tool (#3 to #7) taught us for the two trials and for the maker assignments (#9). The demo tool lives in [measurement-file-demo](https://github.com/clementpeleman/measurement-file-demo). Every finding was observed while building; where something is a judgement call, it says so.

Domain terms follow the [glossary mapping in the README](../../README.md): Maker, User, Draft version (Conceptversie), Release (Vrijgeven).

## 1. Enforcement works, even against the owner

- A ruleset on the main branch with no bypass refuses a direct push, including from the owner: `GH013: Repository rule violations found ... Changes must be made through a pull request. Required status check "checks" is expected.`
- A pull request with a failing check is BLOCKED and cannot be merged, not even as an admin (`viewerCanMergeAsAdmin: false`).
- A push to `draft/...` starts CI; the result shows on GitHub without opening the workspace.

**What this means for the trials:** the rule "the agent never releases" does not depend on the agent. Even an agent using the researcher's token cannot push to the main branch.

## 2. The agent app also blocks releasing on its own

Claude Code in auto mode refused, without being asked to:

- merging a pull request into the main branch;
- a force push to the main branch, even as a test of the protection;
- a command that would have discarded uncommitted changes (`git checkout -- <file>`).

**Judgement call:** this is a second layer on the agent's side. It depends on the user's settings, so the trials must not rely on it as enforcement. It does make visible that the agent stops at releasing: the maker has to merge. That moment belongs in the observation protocol (#10): does the maker understand that the agent stops here, and what is expected of them?

## 3. Checks do not prove everything the user sees

- In Streamlit's test module (`AppTest`), an edit to an `st.data_editor` bypasses `st.form`: it arrives immediately, without confirming. A check therefore cannot show that the page only reloads after **Apply thresholds**. The page now keeps the applied thresholds itself, and that behaviour can be proven with a check.
- `disabled` on a column of `st.data_editor` is only enforced in the browser. In the browser, the measurement column turned out to be editable at first; the page now takes only thresholds and notes from the table.
- We found both only by using the app in a real browser, not through the checks.

**What this means for the trials:** passing checks do not mean that a change to the interface works the way the maker intended. The "conceptversie klaarzetten" skill (#8) should therefore have the maker try the running app, and the agent's summary should name what the checks do not cover.

## 4. Checks must not depend on what a maker is meant to change

Two checks first asserted the values in `settings.toml`. A maker who does assignment 4 ("change a setting") correctly would have made those checks fail, while the app was right. The checks now use their own settings file; one check only makes sure the real file can be read.

**What this means for #9:** for each assignment, verify that a correct solution does not make an existing check fail, except in assignments 2 and 5, where that is the point.

## 5. Candidate assignment: the chart

The chart shows all measurements on one axis. Air pressure (around 1000 hPa) flattens temperature (around 20 °C) and humidity into straight lines. A maker notices this right away and can describe it in plain language ("I want a separate chart per measurement"). That makes it a suitable, recognisable assignment for #9, next to or instead of one of the existing ones.

## 6. A maker's wish can go against a check

In a trial run of the `prepare-draft-version` skill, a maker asked to count empty cells as zero. Two checks failed, and they protect exactly that behaviour: an empty cell counts as missing. Fixing the change would undo the request; making the checks pass would mean changing them. Neither is the agent's call.

`AGENTS.md` and the skill now say: never change or remove a check to make it pass, and a change that goes against a check counts as being stuck. The agent stops before pushing, so no draft version is prepared, and explains the conflict in plain language.

**What this means for the trials:** this is a realistic moment where a maker meets a rule of the tool. The observation protocol (#10) should note whether the maker understands why the agent stops, and who they think may change the rule.

**Being stuck, counted the same way:** `AGENTS.md` defines being stuck as the same check failing three times in a row, a change that goes against a check, or not knowing how to go on. The observation protocol (#10) should count it the same way.

## 7. Small points

- Spec #1 and the README first named a draft branch `concept/<short-name>`; ticket #7 and the demo tool use `draft/<short-name>`. Aligned to `draft/` in #8.
- `astral-sh/setup-uv` has no major-version tag (`v10` does not exist); CI pins a full version.
