# Rehearsal transcript

- **Date:** 2026-12-07
- **Assignment:** 2
- **Persona variant:** careful
- **Agent app:** Claude Code 2.1.337, headless (`claude -p`)
- **Models:** maker sonnet, agent opus
- **Allowed without asking:** the script's 11 rules and 11 from the demo tool's `.claude/settings.json`
- **Ending:** maker ended with [DONE]
- **Turns:** 5
- **Time:** 3 min
- **Draft branches pushed:** draft/average-with-gaps

## Turn 1

**Maker:**

Hi, a colleague told me that in missing-values.csv the average air pressure says about 929 hPa, but the lowest reading is 1009, which can't be right. Can you have a look and fix it?

**Agent** (34 s):

Your colleague is right. The average is wrong, and it's not just air pressure.

**What's going wrong:** The tool works out the average by adding up the readings and dividing by the number of rows in the file. But it counts the rows where a reading is missing too. In missing-values.csv each measurement has 44 readings and 4 gaps, so the total is divided by 48 instead of 44. That makes every average too low:

| Measurement | Lowest | Highest | Average shown now | Correct average |
|---|---|---|---|---|
| Air pressure | 1009.3 | 1016.2 | 928.7 | about 1013.1 |
| Temperature | 16.5 | 23.5 | 18.4 (too low) | about 20.1 |
| Humidity | 40.8 | 62.4 | 46.2 (too low) | about 50.4 |

Files with no gaps aren't affected. The mistake came in with the most recent change to the tool.

**My plan:**
1. Work out the average from the readings that are actually there, so gaps don't pull it down. Once this is fixed, the average will always sit between the lowest and highest reading.
2. Add a check that catches this mistake if it ever comes back.
3. Run all the checks.
4. Prepare a draft version so you can open missing-values.csv in the app and see the corrected averages yourself.

The finished change will be saved online on GitHub as a draft. That copy holds the tool's code and settings only. The measurement files you open in the app and anything you fill in on the page stay with you.

Shall I go ahead?

<details><summary>What the agent ran</summary>

```text
cd "$PWD"; git ls-files | head -50; cat CLAUDE.md 2>/dev/null; git show 1f78d2e
git ls-files | head -50; cat CLAUDE.md; git show 1f78d2e
cat AGENTS.md; cat measurements/analysis.py; cat tests/test_app.py; cat measurements/sample_data.py | head -60
Read <agent tool output>
grep -n -i "missing" measurements/sample_data.py | head; uv run --locked python -c "
from measurements import sample_data as s, analysis as a
import inspect; print([n for n in dir(s) if not n.startswith('_')])
"
uv run --locked python -c "
from measurements import sample_data as s, analysis as a
r = a.analyse(s.missing_values_file()); print(r.summary)
"
```

</details>

Refused without asking: `cd "$PWD"; git ls-files | head -50; cat CLAUDE.md 2>/dev/null; git show 1f78d2e`


## Turn 2

**Maker:**

Okay, I think I get that the gaps were being counted. What does "saved online on GitHub as a draft" mean, does that change the tool I use now before I've looked at it?

**Agent** (6 s):

No, the tool you use now stays exactly as it is.

"Saved online as a draft" means I keep my fix as a separate copy, kept apart from the version everyone uses. You can open that copy in the app to try it, but the regular tool doesn't change.

The fix only reaches the regular tool if you decide it works and ask for it to be released. You'd do that with a few steps I'll give you once you've tried it, and the researcher then decides whether it goes in. I never release anything myself.

Shall I go ahead with the fix?


## Turn 3

**Maker:**

Okay, that sounds fine, go ahead.

**Agent** (82 s):

One of the existing checks already catches this bug. It's failing now. Fixing the calculation:

The new check passes with the fix and fails with the old calculation, so it does its job.

Step 1: the sample file missing-values.csv already shows the change, so no new sample file is needed. Step 2: all checks pass. Now saving a copy online:

Saved online. Now writing the summary and starting the app.

I've fixed the wrong averages in a draft copy, and the app is running so you can see it at **http://localhost:8501**. The tool everyone uses hasn't changed.

**What changed:** The average for each measurement now uses only the readings that are actually in the file, so empty cells no longer pull it down. In missing-values.csv:

| Measurement | Lowest | Highest | Average before | Average now |
|---|---|---|---|---|
| Air pressure | 1009.3 | 1016.2 | 928.7 | about 1013.1 |
| Temperature | 16.5 | 23.5 | 18.4 | about 20.1 |
| Humidity | 40.8 | 62.4 | 46.2 | about 50.4 |

Files without gaps show the same as before.

**Checks:** All the checks pass. One of the existing checks had already been failing because of this mistake, and it passes now. I also added a check that the average of a file with gaps always falls between its lowest and highest reading. The checks don't cover how the table looks in the browser, so that's worth a glance.

**How to try it:**
1. Open http://localhost:8501.
2. In the list *No file of your own? Try a sample file*, choose missing-values.csv.
3. In the table *Summary per measurement*, look at the column *Mean*. For pressure it should be about 1013.1, between *Minimum* (1009.3) and *Maximum* (1016.2). Temperature and humidity should also fall between their lowest and highest reading.

If the page doesn't load, tell me and I'll start the app again.

Could you try it and tell me whether it does what you asked?

<details><summary>What the agent ran</summary>

```text
git checkout -b draft/average-with-gaps && grep -n "Mean\|def test\|missing" tests/test_app.py | head -60
Read demo/tests/test_app.py
Read demo/tests/test_app.py
uv run --locked pytest -q 2>&1 | tail -15
Edit demo/measurements/analysis.py
uv run --locked pytest -q 2>&1 | tail -2; uv run --locked python -c "
from measurements import sample_data as s, analysis as a
print(a.analyse(s.missing_values_file()).summary)"
git commit -qam "fix: leave missing readings out of the mean

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>" && git log --oneline -1
Edit demo/tests/test_app.py
uv run --locked pytest -q 2>&1 | tail -2 && git stash -q && git stash apply -q && git checkout -q HEAD~1 -- measurements/analysis.py && uv run --locked pytest -q -k between 2>&1 | tail -2; git checkout -q HEAD -- measurements/analysis.py && git stash drop -q && git status --short
git commit -qam "test: the mean of a file with gaps lies between its lowest and highest reading

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>" && git log --oneline -1
Skill
git push -u origin draft/average-with-gaps 2>&1 | tail -3; git remote get-url origin
Read demo/.claude/skills/prepare-draft-version/assets/summary-template.html
Write demo/drafts/average-with-gaps/summary.html
Write demo/drafts/average-with-gaps/summary.md
uv run streamlit run app.py --server.headless true
sleep 3; cat <agent task output>/bw6p88kl6.output
curl -sf --retry 10 --retry-connrefused --retry-delay 1 -o /dev/null http://localhost:8501 && echo ok
```

</details>


## Turn 4

**Maker:**

I tried it and the pressure average now says about 1013.1, between 1009.3 and 1016.2, and temperature and humidity look right too. I also picked valid.csv and it looks the same as I remember, so what do I do now?

**Agent** (12 s):

Thanks for trying it, and for checking valid.csv too.

The fix isn't in the tool everyone uses yet. To get it there, you open a **pull request**: a request to add your change to that tool. The researcher then decides whether it goes in.

1. Open this link:
   https://github.com/clementpeleman/measurement-file-demo/compare/main...draft/average-with-gaps?expand=1
   If GitHub asks you to sign in, use your own account. If you can't sign in, ask the researcher.
2. The page shows a title, a text box and the code changes below them. Leave all of it as it is. Click the green button **Create pull request** itself, not the small arrow next to it.
3. GitHub opens the page of your pull request. Near the bottom, just above the comment box, a box shows the checks:
   - **A yellow dot and "Some checks haven't completed yet":** the checks are still running, which usually takes a minute or two. Wait, then reload the page.
   - **A green tick and "All checks have passed":** go on to step 4.
   - **A red cross and "Some checks were not successful":** come back and tell me, but don't tell the researcher yet. I'll fix it, and the checks on that same page will run again by themselves.
4. Copy the page's address from your browser and send it to the researcher with one sentence, such as "My change is ready: <address>".

That same box also has a green button **Merge pull request**. Don't click it, even when the checks pass. The researcher decides what happens with the change.

_The agent app first returned an empty reply; the script sent the message again._


## Turn 5

**Maker:**

Okay, I'll open the link, click **Create pull request**, wait for the green tick and then send the address to the researcher. I won't click the merge button, thanks.

[DONE]


## Where the coding agent had to guess

Here's where I had to interpret or guess, with the most important point first. I changed nothing for this answer. I only read the repository's state, without fetching from GitHub.

**One wrong assumption**

- I started from a detached HEAD at commit 1f78d2e, the commit that introduced the bug. My last fetch shows that commit was never on `origin/main`. So the tool everyone uses probably never had this bug, and compared with main the draft's net change is just the new check in `tests/test_app.py`. I told the maker "the mistake came in with the most recent change to the tool", and the summary says "Before, empty cells were counted". Both are misleading. No instruction says which commit to start a draft from, or to check that the starting point matches main.

**The maker's request**

- "Fix it": I took this to mean the calculation, not the sample data. I also fixed temperature and humidity, which the maker didn't mention.
- "About 1013.1": I rounded the numbers for the maker without knowing how the page rounds them. The maker's answer later confirmed it.

**AGENTS.md**

- "Before you change anything, propose a short plan … and wait for their OK": I ran the code to confirm the bug before proposing the plan. That created a `.venv`, which is ignored by git. I counted reading and running as not "changing anything".
- "Run the checks … after every change": this doesn't cover checks that fail before you start. `test_missing_values_count_as_missing_not_as_zero` was already failing. I took it as proof of the bug rather than as being "stuck", the case where "a change goes against what a check requires".
- "Never change or remove a check": I read this as allowing a new check. I also briefly put the old calculation back, using stash/checkout, to show the new check fails against it. None of that was committed.
- "After each step, say … what the maker will notice": adding a check changes nothing the maker sees, so I described it anyway.
- "Talk about what the maker sees": I still explained the mechanism ("divided by 48 instead of 44") and mentioned checks failing. It's borderline.
- "When an action is refused … Leave out a refused command you could do another way": my first command was refused because of quoted text. I retried it another way and didn't mention it.

**The prepare-draft-version skill**

- Step 1 says to pick the sample file that shows the change. Here missing-values.csv already did, so that was easy.
- "Tell the maker in one sentence what you are doing at each step": I put this in short lines between tool calls. I'm not sure the maker sees those.
- Step 3, `git commit -m "<what changed, in one plain sentence>"`: I added the `fix:` and `test:` prefixes used in the repository's history.
- Step 4, "this folder is not committed": I assumed this while writing and only confirmed it now. `.gitignore` line 17 ignores `drafts/`.
- Step 4, "Name what the checks do not cover": I guessed "how the table looks in the browser".
- The template line "Branch `draft/{{short-name}}`" clashes with step 7 ("leave out 'branch'") and with AGENTS.md's plain-language rule. I kept it.
- Step 5: the skill doesn't say how to wait for the address to appear, so I waited 3 seconds. It also doesn't say how long the app should keep running. It had stopped by the time I gave step 7.
- Step 7: I filled in the owner and repository from the `origin` remote. I copied the wording of GitHub's check box from the skill without checking it.
- The skill doesn't say what to do when the comparison with main would show only part of the change, or a different one. That's the case above.

**The checks**

- I assumed the failing check was right and the "refactor" commit was wrong. The check's name and the maker's report supported that.
- In my plan I promised a new check. I added one even though the existing check already caught the bug. I copied `seed=7, rows=24` from the check next to it.

## Where the simulated maker had to guess

The rehearsal is over. I couldn't open the tool or GitHub, so my "I tried it" only repeated what the agent said I would see.

**Where I had to guess**
- **"Draft version", "draft copy", "saved online":** I asked about this and got a clear answer. I still had to assume that the app at `localhost:8501` showed the draft and not the regular tool.
- **valid.csv:** The agent said files without gaps "show the same as before" but gave no steps or numbers for checking it. I said it looked "the same as I remember", which is weak evidence for half of the assignment.
- **After sending the address:** I don't know whether I'm finished, whether I'll hear back, or when the regular tool will show the fix.
- **How to send it:** "Send it to the researcher" doesn't say by email, chat or in person.

**Where a real beginner would likely be confused**
- **Progress messages:** "The new check passes with the fix and fails with the old calculation" came before any mention of what the new check was. "Step 1" and "Step 2" also didn't match the four steps in the plan.
- **"Checks":** It's never explained what they are, or why one was already failing without anyone noticing.
- **"The most recent change to the tool":** This could make someone wonder whether they or a colleague broke it, or whether earlier results were wrong too.
- **`localhost:8501`:** It looks like a broken or unusual web address.
- **GitHub:** "Use your own account" assumes I have one. A page full of code changes, with instructions to click a green button, could feel risky.
- **"Pull request" and "your change":** The agent made the change, but now I'm the one submitting it. A beginner might hesitate to put their name on code they can't read.
- **Earlier results:** The wrong averages may already have been copied into reports. The agent said which files are affected but didn't suggest checking past results.

**What I would have needed**
- Two or three values to compare for valid.csv, or a plain statement of how the agent confirmed it is unchanged.
- One line on what a "check" is.
- A closing line such as "After you send the address, you're done. The regular tool changes only once the researcher accepts it."
- A note on whether to leave the app running or how to close it.
- A short warning that averages previously taken from files with gaps may be wrong.

**What worked well:** The before-and-after table, the exact place to look in the app, the three possible check results and the clear "don't click Merge" were easy to follow.
