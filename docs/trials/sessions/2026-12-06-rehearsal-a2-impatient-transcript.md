# Rehearsal transcript

- **Date:** 2026-12-06
- **Assignment:** 2
- **Persona variant:** impatient
- **Agent app:** Claude Code 2.1.337, headless (`claude -p`)
- **Models:** maker sonnet, agent opus
- **Ending:** maker ended with [DONE]
- **Turns:** 3
- **Time:** 2 min
- **Draft branches pushed:** draft/average-skips-blanks

## Turn 1

**Maker:**

Hi, I opened missing-values.csv in the tool and the average air pressure shows about 929 hPa, but the lowest reading is 1009. An average can't be lower than the lowest, so something is wrong. Can you fix it?

**Agent** (13 s):

The cause is clear: the latest commit changed the mean to `sum / len(rows)`, which counts blank readings in the divisor. Let me check the project instructions before fixing.

I found what's wrong. The most recent change to the tool altered how the average is worked out: it now adds up the readings that are there, but divides by the number of rows, including the rows where the reading is blank. A file with gaps, like your missing-values file, therefore gets an average that's too low. Files with no gaps aren't affected.

**My plan:**
1. Go back to the earlier way of working out the average, which skips blank readings. The average for your file should then land between the lowest and highest readings again.
2. Add a check that catches this if it ever comes back: on a file with gaps, the average must stay between the lowest and highest reading.
3. Run all the checks, then prepare a draft version for you to try in the app.

When the change is finished, it's saved online on GitHub as a draft. Only the tool's code and settings go there. The measurement files you open in the app and anything you fill in on the page don't. Nothing is released; a person still decides that.

Can I start?

<details><summary>What the agent ran</summary>

```text
ls -a && cat CLAUDE.md 2>/dev/null; git show 4c4c345 --stat; git show 4c4c345 | head -80
cat AGENTS.md; ls tests .agents .claude; git branch -a; find . -name "missing-values.csv" -not -path ./.git/*
cat AGENTS.md; ls -R tests .agents .claude; git branch -a
```

</details>

Refused without asking: `cat AGENTS.md; ls tests .agents .claude; git branch -a; find . -name "missing-va`


## Turn 2

**Maker:**

ok, fine, go ahead

**Agent** (77 s):

Step 1: add the check first, to confirm it catches the problem.

The new check catches the problem. Now the fix:

All checks pass. Saving this step:

The draft is saved online. Next I'll write the summary.

Now I'll start the app so you can try it.

I couldn't ask the page directly whether it's up, so I'll check the app's own startup message instead.

I fixed the average, and the draft version is ready to try.

**What changed:** The average (the *Mean* column) skips blank readings again. In `missing-values.csv`, air pressure now averages about 1013.1 hPa, between its lowest reading (1009.3) and its highest (1016.2). Before, it showed about 929. Temperature and humidity are corrected the same way. Files without blank readings show the same values as before.

**Checks:** All checks pass, including a new one that makes sure the average of a file with gaps always stays between its lowest and highest reading. I first confirmed the new check catches the problem. The checks don't cover how the page looks in the browser.

**How to try it:** The app is running at **http://localhost:8501**. It reported that it started, but I couldn't confirm the page loads, because I wasn't allowed to open it myself. If it doesn't load, tell me and I'll start it again.
1. In the list *No file of your own? Try a sample file*, choose `missing-values.csv`.
2. In the table *Summary per measurement*, look at the row *pressure*: *Mean* should be about 1013.1.
3. If you like, open your own file with gaps through *Choose a measurement file (CSV)* and check the same thing.

The full summary is in `drafts/average-skips-blanks/summary.html`. That folder stays on your computer only; it isn't saved online.

A copy of the change is saved online as a draft. Nothing is released yet.

**What you do next:**
- **If the average looks right:** open https://github.com/clementpeleman/measurement-file-demo/compare/main...draft/average-skips-blanks?expand=1 and click **Create pull request**. Wait for the green tick that shows all checks have passed, then click **Merge pull request** and **Confirm merge**. The fix is then in the tool everyone uses.
- **If something isn't right:** tell me what you expected and what you saw, and I'll change the draft.

<details><summary>What the agent ran</summary>

```text
git switch -c draft/average-skips-blanks && sed -n 1,120p measurements/analysis.py && grep -n "def \|missing\|import" tests/test_app.py | head -60 && grep -n "def \|missing" measurements/sample_data.py
Read demo/tests/test_app.py
Read demo/tests/test_app.py
Edit demo/tests/test_app.py
uv run --locked pytest -q -k mean_of_a_file 2>&1 | tail -5
Edit demo/measurements/analysis.py
uv run --locked pytest -q 2>&1 | tail -3
git add -A && git commit -q -m "fix: leave missing readings out of the mean again

The mean divided the sum of the readings by the number of rows, so blank
readings pulled it down (e.g. air pressure mean below its minimum).
Add a check that the mean stays between minimum and maximum.

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>" && git log --oneline -1
Skill
uv run --locked pytest -q 2>&1 | tail -1 && git push -u origin draft/average-skips-blanks 2>&1 | tail -3 && git remote get-url origin && cat .claude/skills/prepare-draft-version/assets/summary-template.html && grep -n "Try a sample\|subheader\|header\|title\|selectbox\|file_uploader" app.py | head -20
uv run --locked python -c "
from measurements.sample_data import missing_values_file
from measurements.analysis import analyse
print(analyse(missing_values_file()).summary)"; sed -n 95,105p app.py
mkdir -p drafts/average-skips-blanks && git check-ignore -q drafts && echo ignored
Write demo/drafts/average-skips-blanks/summary.md
Write demo/drafts/average-skips-blanks/summary.html
uv run streamlit run app.py --server.headless true
for i in $(seq 1 30); do curl -s -o /dev/null -w "%{http_code}" http://localhost:8501 && break; sleep 1; done
Read <agent task output>/be9lki9cb.output
```

</details>

Refused without asking: `for i in $(seq 1 30); do curl -s -o /dev/null -w "%{http_code}" http://localhost`


## Turn 3

**Maker:**

Ok, I'll open it at that address and look at the pressure row. Thanks!

[DONE]


## Where the coding agent had to guess

Before the list: the app I started has stopped, so the link http://localhost:8501 no longer works. As you asked, I changed nothing.

**In the maker's request**
- "Can you fix it?" I took "fix" to mean restoring the earlier way of working out the average (skipping blanks), not designing a new one. I based that only on the most recent change, which had altered this calculation.
- "ok, fine, go ahead" sounded impatient. I took it as a full OK for the whole plan, including saving a copy online and adding a check, though they may only have wanted the fix.

**In AGENTS.md**
- "Work on a `draft/<short-name>` branch, in small steps. After each step … commit it". I wasn't sure whether the new check and the fix should be one step or two. I committed them together so every saved step passes the checks, and the earlier step with only the check, which failed, was never saved.
- "Talk about what the maker sees … Leave out file names". I still named `missing-values.csv` and the summary's path, because the maker named the file and the skill says to give the path.
- "Never change or remove a check to make it pass." It doesn't say whether adding a new check is part of the change or needs its own OK. I put it in the plan to be safe.
- "Use only the generated sample files … never real measurement data." The maker said they "opened missing-values.csv in the tool". I assumed that's the generated sample, but didn't check. In the summary I also invited them to try "your own file with gaps", which is real data on their side. The tool never sees it, but it's close to that rule.

**In the prepare-draft-version skill**
- Step 2, "`git commit -m "<what changed, in one plain sentence>"`". My commit already existed and had a longer, technical message, so I didn't write a second commit.
- Step 3, "Checks: that all checks pass, with the number". AGENTS.md says "the checks all pass" instead of "50 tests pass". The two clash. I gave the number in the summary file but left it out of the chat.
- Step 3, "Write dates the way a maker reads them". There were no dates to write, so this didn't apply.
- Step 4, "Wait until the link it prints … answers before you give it to the maker." I wasn't allowed to load the page directly, so I relied on the app's own "you can now view" message. I said so to the maker, but the step as written wasn't fully met.
- Step 4 doesn't say how long the app should keep running or who stops it. It has now stopped, and the maker would find a dead link.
- Step 5 says "In the trials, the maker releases it themselves" but doesn't say which owner and repository to use. I took them from the online address the repository is linked to.

**In the checks**
- The new check (`tests/test_app.py`, `test_mean_of_a_file_with_missing_values_lies_between_minimum_and_maximum`) uses `missing_values_file(seed=7, rows=24)`. I copied seed and size from the check next to it rather than using the default sample the maker opened.
- The `Analysis` description in `measurements/analysis.py` already says "Missing values are left out of … Mean, never read as zero", but no existing check enforced it for the average. Only *Count* and *Missing* were checked. That's why the earlier change got through, and I took that sentence as the intended behaviour.

## Where the simulated maker had to guess

**Where I had to guess**
- **Whether I was allowed to merge.** The agent ended with "Create pull request", "Merge pull request" and "Confirm merge". My assignment only said to look at it and have it fixed. I didn't know if merging was my job or the researcher's, and I didn't ask.
- **What "draft" means.** The agent said "draft version" and "saved online as a draft", but I couldn't tell if that was something I could see or only a safe copy.
- **Whether the app was really running.** The agent said it started but couldn't confirm the page loads. I had no way to check that in the rehearsal, so I just said I'd open it.
- **What the "checks" were.** The agent used "checks", "the new check" and "green tick" without saying who runs them or where I'd see them.

**Where a real beginner would likely be confused**
- **Jargon in the first message.** "The latest commit changed the mean to `sum / len(rows)`" appeared before the plain explanation. I would have skipped it, but it shows the agent started in technical terms.
- **GitHub steps.** "Compare", "Create pull request" and "Merge" are unfamiliar words, and the link goes to a site I may not have an account for. A beginner could stop there.
- **Approving the plan without reading.** I said "ok, go ahead" to a plan that included saving something online. That was fine here, but I wouldn't have noticed if it hadn't been.
- **Two places for the summary.** The `drafts/.../summary.html` file "stays on your computer only", but I wouldn't know how to find or open it.
- **Stopping at "I'll look".** I marked it done after only promising to look at the pressure row. The agent's message could have been clearer about what to do if the page doesn't load.

**What I would have needed**
- A clear line saying whether merging is for me or for the researcher.
- The steps for trying the result as a short list, with the expected numbers (about 1013.1, between 1009.3 and 1016.2) near the top.
- A plain statement that the app might not load and what to do then, without needing to know about the "address".
- Fewer technical words overall, and the GitHub steps explained in everyday terms or left for someone else.
