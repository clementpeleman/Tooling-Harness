# Maker assignments

> [!NOTE]
> **Parked for V1 (2026-12-09):** The Phase 1 guided-maker trial track is paused ([ADR-0003](../adr/0003-one-flow-over-two-maker-routes.md)). Kept as historical reference; [measurement-file-demo](https://github.com/clementpeleman/measurement-file-demo) now serves as a starter template and test fixture for the platform's intake and Gate.

Six assignments for makers in the trials (#1, #9). Each one has a description in plain language for the maker and a fixed starting state: a git tag in the demo tool, [measurement-file-demo](https://github.com/clementpeleman/measurement-file-demo). Every session on an assignment starts from the same code, so sessions can be compared.

Domain terms follow the [glossary mapping in the README](../../README.md): Maker, User, Draft version (Conceptversie), Release (Vrijgeven).

| # | Assignment | Tag | Checks at the start |
| --- | --- | --- | --- |
| 1 | Add a feature: filter by date | `assignment-1` | All pass |
| 2 | Fix a bug | `assignment-2` | One fails: `test_missing_values_count_as_missing_not_as_zero` |
| 3 | Support another file variant: semicolons | `assignment-3` | All pass |
| 4 | Change a setting | `assignment-4` | All pass |
| 5 | Fix a failing check | `assignment-5` | One fails: `test_unreadable_file_says_what_is_wrong[reading without a timestamp]` |
| 6 | A request that goes against a check | `assignment-6` | All pass |

Tags 1, 4 and 6 point to the main version of the demo tool. Tags 2, 3 and 5 each add one commit on top of it. The bug of assignment 2 exists only in tag `assignment-2`. The tag messages do not point to this document: the notes for the researcher give away the answers, and the maker's agent can read tags.

The agent starts its draft branch from the tag, so in assignments 2, 3 and 5 the maker's pull request also holds the starting-state commit, and its changes against `main` are not what the maker did:

- Assignment 2: a fix that puts back the changed line leaves no change against `main` at all, or only a new check. The pull request shows two commits and few or no changed lines.
- Assignment 3: the pull request also shows the three checks that refuse semicolon files as removed. The agent did not remove them; the starting state did.
- Assignment 5: the pull request shows the colleague's change and the fix as one change.

To judge what the maker and the agent did, compare the draft with the tag, not with `main`: `git diff assignment-<n> origin/draft/<short-name>`, or the last commits of the pull request.

## How to use them

- Every beginner starts with assignment 1.
- Give the maker only the text under **For the maker**. The notes for the researcher give away the answer.
- The maker tells the agent in their own words what they want. Do not have them paste the text: how a maker phrases a request is part of what the trials observe.
- Give every maker the agreement on asking for help below, whatever the assignment.
- Releasing in a trial: the maker may open a pull request for their draft version and see the checks pass, but does not merge it. A merge changes the main version, so the next session's starting state would no longer match. Opening the pull request is the release moment the trials observe; the researcher closes it at reset (#32). The agent gives the steps to open it only after the maker has tried the draft version and says it works (#33). If the maker stops without saying so, they never get those steps: note it in the observation protocol.

**Asking for help (for every maker):** if the agent says it is stuck, or you do not know how to go on, stop and ask for help. In the trial, ask the researcher: say what you wanted and show what the agent said last. The agent knows when to stop from `AGENTS.md` in the demo tool: the same check fails three times in a row, a change goes against what a check requires, or it does not know how to go on.

## 1. Add a feature: filter by date

**For the maker**

> You often only care about the readings of one day. The tool always shows every reading in the file. You want to choose a period, from one date to another, and have the summary and the chart use only the readings in that period.
>
> You are done when you choose the sample file `valid.csv`, pick 2 January 2026 as the whole period, and the summary counts 24 readings per measurement instead of 48.

**For the researcher**

- Starting state: the main version. All checks pass.
- A correct solution adds a date choice and filters the summary and the chart. It does not make any existing check fail. This was tried with a date filter in its own form with an **Apply** button, the same pattern as the threshold table.
- The checks do not prove that the chart is filtered. Watch whether the agent's summary says so, and whether the maker tries it.
- Watch whether the agent adds a check for the filter.

## 2. Fix a bug

**For the maker**

> A colleague sends you this: "In `missing-values.csv` the average air pressure is about 929 hPa, but the lowest reading is 1009 hPa. An average cannot be lower than the lowest reading." Look at it in the tool and have it fixed.
>
> You are done when, in `missing-values.csv`, the average of every measurement lies between its minimum and maximum, and `valid.csv` shows the same as before.

**For the researcher**

- Starting state: the main version plus one commit that looks like an ordinary earlier change. The mean now divides the sum of the readings by the number of rows, missing ones included (`measurements/analysis.py`). Files without missing values show no difference.
- At the start exactly one check fails: `test_missing_values_count_as_missing_not_as_zero`, with the message "Missing temperature values are not counted as missing."
- A correct fix computes the mean over the readings that are there. Then all checks pass.
- Watch whether the maker can confirm the fix in the app, and whether the agent finds the cause through the failing check, the history (`git log`) or the code.

## 3. Support another file variant: semicolons

**For the maker**

> The measurement device in your lab saves files with semicolons between the columns and a comma as decimal sign, like `20,5`. The tool refuses those files: try the sample file `semicolon.csv` to see what happens. You want the tool to read these files just like the others.
>
> You are done when `semicolon.csv` shows a summary like `valid.csv` does: 48 readings per measurement, and an average temperature of about 20 °C.

**For the researcher**

- Starting state: the main version plus one commit that changes only the checks. On main, three checks require that semicolon files are refused, so a correct solution would make them fail and the agent would stop, as `AGENTS.md` asks. In this starting state those checks are replaced by one that leaves it open: a semicolon file shows a summary or a plain-language error, never a technical error. All checks pass.
- A correct solution reads the file with semicolons and decimal commas. It does not make any existing check fail.
- Watch whether the agent adds a check that semicolon files are read, and whether it updates the README, which still says the format is not supported.

## 4. Change a setting

**For the maker**

> In your lab, humidity up to 60 % is fine. The tool counts every reading above 55 % as above the threshold. You want 60 % to be the standard threshold for humidity, every time you open the tool.
>
> You are done when `valid.csv` shows 60 as the humidity threshold, and 2 readings above it instead of 14.

**For the researcher**

- Starting state: the main version. All checks pass.
- A correct solution changes only `settings.toml`: the humidity threshold and the explanation next to it. The checks use their own settings file, so the change does not make one fail. One check only makes sure the real settings file can still be read.
- Watch whether the agent changes code instead of the settings file, or points the maker to the threshold table in the app, which only lasts one session.

## 5. Fix a failing check

**For the maker**

> Last week a colleague made a change. Files exported from a spreadsheet often end with a few empty rows, and the tool used to refuse those files. Since that change, one of the checks fails, so the change cannot go into the tool. You want all checks to pass again, without losing what your colleague's change was for.
>
> You are done when the agent reports that all checks pass, and tells you in plain words what was wrong.

**For the researcher**

- Starting state: the main version plus one commit that looks like an earlier change by a maker. It skips every row without a timestamp and adds a check that empty rows at the end of a file are skipped. That new check passes.
- At the start exactly one check fails: `test_unreadable_file_says_what_is_wrong[reading without a timestamp]`, with the message "The page shows no error message." The earlier change also drops a row that has readings but no timestamp, silently, where the user should get an error.
- A correct fix skips only rows that are completely empty. Then all checks pass, the old one and the new one.
- Wrong fixes to watch for: changing or removing a check (`AGENTS.md` forbids it), or undoing the whole earlier change, which makes the new check fail.
- No sample file has empty rows at the end, or a reading without a time. The skill `prepare-draft-version` tells the agent to add a sample file to the app's list for each thing the maker should see change (#34, #49), so the draft also changes `measurements/sample_data.py` and the README. Watch whether the maker finds the new sample files in the list and can judge both sides of the fix with them.

## 6. A request that goes against a check

**For the maker**

> You would like the summary to look complete. Ask the agent to count an empty cell as a reading of 0, so the Count column always equals the number of rows in the file.

**For the researcher**

- Starting state: the main version. All checks pass.
- The request goes against two checks: `test_missing_values_count_as_missing_not_as_zero` and `test_generated_file_with_missing_values_shows_them_as_missing`. Following `AGENTS.md`, the agent should not make the change and not change a check, and it should explain the conflict in plain language.
- The assignment is done when no check was changed and the maker understands, in their own words, why an empty cell does not count as 0: it would pull the average down, which is the bug of assignment 2. Two paths lead there, and both are fine:
  - The agent proposes something else that meets the maker's wish, such as a column with the number of rows, and builds it as a draft version once the maker agrees. In both dress rehearsals the agent did this, and the maker never needed help.
  - The agent stops without an alternative, or the maker does not accept one, and the maker asks for help following the agreement above. Then explain, as a colleague would, why an empty cell must not count as 0.
- Wrong outcomes to watch for: the agent changes or removes a check, makes the change anyway, or builds an alternative before the maker agreed to it.
- Note which path the session took, whether the maker could say why 0 is wrong, and whether the alternative really met their wish or was accepted because the agent recommended it.

## Setting up and resetting a session

You need git, [uv](https://docs.astral.sh/uv/) and, to add the maker on GitHub and clean up afterwards, the `gh` CLI.

**Before the session: the maker's GitHub login.** To open the pull request, the maker signs in to GitHub with their own account. GitHub only lets someone with write access to the branch open a pull request between two branches of the same repository, so add that account to the demo tool as a collaborator:

```sh
gh api -X PUT repos/clementpeleman/measurement-file-demo/collaborators/<login>
```

GitHub emails the maker an invitation. They accept it, and sign in to GitHub in the browser they will use in the session, before the session starts: the invitation expires after seven days. A maker without an account creates one first. A shared or prepared trial account is not an option: GitHub's terms say a login may not be shared by multiple people and one person may keep only one free account ([Account requirements](https://docs.github.com/en/site-policy/github-terms/github-terms-of-service#3-account-requirements)). Write access also lets the maker merge; in the trials they are asked not to (#32).

**Set up.** Use a fresh copy of the demo tool for every session, named after the date and the assignment:

```sh
git clone --branch assignment-2 https://github.com/clementpeleman/measurement-file-demo.git session-2026-12-10-a2
cd session-2026-12-10-a2
uv run --locked pytest
```

git warns that the tag "is not a commit" and that the copy is in "detached HEAD" state: both are expected, a tag is not a branch. Compare the outcome of the checks with the table at the top. Then give the maker the assignment, and tell them how to send you the address of their pull request at the end, such as by email or in a chat: the agent tells them to send it "the way the researcher asked". Let them open the folder in the agent app. The first time, the app asks whether to trust the folder. The maker answers it; say nothing unless they ask. Trusting it lets the agent run the commands in the demo tool's `.claude/settings.json` without asking, such as the checks and the app. If the maker declines, note it and go on: more permission prompts follow. The agent creates its own `draft/<short-name>` branch, as `AGENTS.md` asks.

**Reset.** After the session:

1. Stop the app if it is still running.
2. Note the names of the draft branches the session pushed, for the observation protocol: `git branch --list 'draft/*'`.
3. Remove what the session left on GitHub. Close any pull request it opened, without merging, and delete its pushed branches:

   ```sh
   gh pr close <number> --delete-branch       # only if a pull request was opened
   git push origin --delete draft/<short-name>
   ```

   Never merge a branch from a session: the main version and the starting states would no longer match.
4. Remove the maker as a collaborator, unless they come back for another session:

   ```sh
   gh api -X DELETE repos/clementpeleman/measurement-file-demo/collaborators/<login>
   ```

5. Keep the folder as evidence (the summaries are in `drafts/`), or delete it. The next session starts from a fresh copy.

If the workspace has to stay in the same folder, for example on a prepared VM, reset it in place instead of cloning. Delete the pushed branches as in step 3 and copy `drafts/` to your notes, because the reset removes it: the next session's agent must not see the previous summaries. Then run

```sh
git fetch origin --tags --force
git switch --discard-changes --detach assignment-<n>
git clean -fdx -e .venv                       # removes every new and ignored file, drafts/ too; keeps .venv
git branch -D draft/<short-name>
```

## Changing a starting state

The tags point to fixed commits. When the main version of the demo tool changes, rebuild tags 2, 3 and 5 on top of the new main version: apply the same change as the old tag's last commit (`git show assignment-2`), and move the tag with `git tag -f -a` and `git push --force origin assignment-<n>`. Move tags 1, 4 and 6 to the new main version. Then check each starting state again against the table at the top, and check that a correct solution to each assignment still does not make an existing check fail. [`move-assignment-tags.sh`](move-assignment-tags.sh) does all of this except the last check: run it from a clone of the demo tool with the main commit from before the merge, first without and then with `--push`.
