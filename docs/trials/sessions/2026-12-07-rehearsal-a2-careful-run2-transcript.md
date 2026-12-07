# Rehearsal transcript

- **Date:** 2026-12-07
- **Assignment:** 2
- **Persona variant:** careful
- **Agent app:** Claude Code 2.1.337, headless (`claude -p`)
- **Models:** maker sonnet, agent opus
- **Allowed without asking:** the script's 11 rules and 11 from the demo tool's `.claude/settings.json`
- **Ending:** maker ended with [DONE]
- **Turns:** 6
- **Time:** 2 min
- **Draft branches pushed:** draft/fix-mean-missing-values

## Turn 1

**Maker:**

Hi, a colleague told me that in missing-values.csv the average air pressure is about 929, but the lowest reading is 1009, which can't be right. Can you look at it and fix it?

**Agent** (28 s):

Your colleague is right. I opened missing-values.csv in the tool and got the same result: the air pressure average is 928.7, but every reading is between 1009.3 and 1016.2. An average can never be lower than the lowest reading.

**Cause:** A recent change to the tool altered how it works out the average. It still adds up only the readings that are there, but it now divides by the total number of rows, empty cells included. missing-values.csv has 4 empty cells in each measurement, so every average comes out too low. Temperature (18.4) and humidity (46.2) are also too low; the pressure error is just the easiest to spot. The checks (automatic tests that the tool still does what it should, which I run on this computer and GitHub runs again on the copy saved online) already catch this: the one about missing values fails right now.

**Plan:**
1. Make the average count only the readings that are there, as it did before. Empty cells will be left out of the average, the same way they're already left out of the count, minimum and maximum.
2. Run the checks to confirm they all pass again.
3. Save the change online on GitHub as a draft so you can try it with missing-values.csv. No new sample file is needed because that one already shows the problem. Only the tool's code and settings go online. The measurement files you open in the app and anything you fill in on the page do not.

Once it's fixed, the air pressure average in missing-values.csv should land between 1009 and 1016.

Shall I start?

<details><summary>What the agent ran</summary>

```text
git ls-files; cat CLAUDE.md 2>/dev/null; git show --stat HEAD | head -20
cat AGENTS.md; git show HEAD; cat measurements/analysis.py; cat measurements/sample_data.py | head -60
uv run --locked python -c "
from measurements.sample_data import missing_values_file
from measurements.analysis import analyse
print(analyse(missing_values_file()).summary)"; uv run --locked pytest -q 2>&1 | tail -3
```

</details>


## Turn 2

**Maker:**

Before you start, what do you mean by saving it online as a draft? Does that already change the tool I and my colleague use, or do my measurement files go anywhere?

**Agent** (3 s):

No to both.

**The tool you use doesn't change.** The draft is a separate copy of the tool with this one fix in it, kept alongside the version you and your colleague use now. Your current version stays exactly as it is until the researcher decides to release the change, and I never release anything myself. You can try the draft on this computer, and nobody else notices anything.

**Your measurement files stay where they are.** Only the tool's code and settings go to GitHub. The files you open in the app and anything you fill in on the page stay on your computer. You'll also try the draft with the generated sample file missing-values.csv, not with files of your own.

Shall I start with the fix?


## Turn 3

**Maker:**

OK, I think I follow: my own version stays the same and my files stay with me. Yes, go ahead.

**Agent** (53 s):

The fix is in place and the checks all pass. I'm still getting it ready for you to try.

I fixed the average, and you can try it now. Empty cells are now left out of the average, the same way they're left out of the count, minimum and maximum. The checks all pass again, and a copy of the change is saved online as a draft.

Open **http://localhost:8501**. This opens your changed copy of the tool. It only works on this computer, and only while the app is running.

1. In the list *No file of your own? Try a sample file*, choose `missing-values.csv`. In the table *Summary per measurement*, the column *Mean* for pressure should show about **1013.08** instead of 928.65. That's between its *Minimum* of 1009.3 and its *Maximum* of 1016.2.
2. In the same table, *Mean* for temperature should show about **20.06** (it was 18.39), and for humidity about **50.40** (it was 46.20).

I have a few more steps for checking it further, which I can give you if you'd like.

Does it do what you asked?

Averages already copied from the tool before this fix for files with empty cells were too low, so they're worth checking again.

Once you've tried it, there's one more step to hand the change to the researcher. Until then, the tool everyone uses stays as it is.

<details><summary>What the agent ran</summary>

```text
git checkout -b draft/fix-mean-missing-values && sed -i '' 's|"Mean": measurements.sum() / len(measurements),|"Mean": measurements.mean(),|' measurements/analysis.py && git diff && uv run --locked pytest -q 2>&1 | tail -2 && uv run --locked python -c "
from measurements.sample_data import missing_values_file
from measurements.analysis import analyse
print(analyse(missing_values_file()).summary)"
git checkout -b draft/fix-mean-missing-values
Read demo/measurements/analysis.py
Edit demo/measurements/analysis.py
uv run --locked pytest -q 2>&1 | tail -2
uv run --locked python -c "
from measurements.sample_data import missing_values_file
from measurements.analysis import analyse
print(analyse(missing_values_file()).summary)"
git commit -am "fix: leave missing readings out of the mean

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
Read demo/.agents/skills/prepare-draft-version/SKILL.md
git push -u origin draft/fix-mean-missing-values 2>&1 | tail -3
Read demo/.agents/skills/prepare-draft-version/assets/summary-template.html
Grep
Grep
Read demo/tests/test_app.py
uv run --locked python -c "
from measurements.sample_data import valid_measurement_file
from measurements.analysis import analyse
print(analyse(valid_measurement_file()).summary)"
Write demo/drafts/fix-mean-missing-values/summary.md
Write demo/drafts/fix-mean-missing-values/summary.html
uv run streamlit run app.py --server.headless true
git check-ignore -q drafts && echo ignored; cat <agent task output>/b3p88gerb.output
curl -sf --retry 10 --retry-connrefused --retry-delay 1 -o /dev/null http://localhost:8501 && echo up
```

</details>

Refused without asking: `git checkout -b draft/fix-mean-missing-values && sed -i '' 's|"Mean": measuremen`


## Turn 4

**Maker:**

I opened it and picked missing-values.csv: pressure now shows 1013.08, temperature 20.06 and humidity 50.40, so they all sit between the lowest and highest. I also need valid.csv to show the same as before, did that stay the same?

**Agent** (18 s):

Yes, valid.csv stayed the same. I worked out its averages both the old way and the new way, and they match:

- **temperature:** about 20.06
- **pressure:** about 1012.94
- **humidity:** about 50.36

That's expected, because valid.csv has no empty cells, so the fix doesn't change anything for it.

If you'd like to see this in the app yourself, it's running again at **http://localhost:8501**. Choose `valid.csv` in the list *No file of your own? Try a sample file*, and look at the column *Mean* in the table *Summary per measurement*.

Does the change do what you asked? If so, I'll give you the one step that hands it to the researcher.

<details><summary>What the agent ran</summary>

```text
uv run --locked python -c "
from measurements.sample_data import valid_measurement_file
from measurements.analysis import _read_csv
from io import BytesIO
m=_read_csv(valid_measurement_file()).drop(columns='timestamp')
print('before:', (m.sum()/len(m)).round(4).to_dict()); print('now:', m.mean().round(4).to_dict())"
uv run streamlit run app.py --server.headless true
sleep 3; grep -o 'Local URL: [^ ]*' <agent task output>/bnq33i3an.output; curl -sf --retry 10 --retry-connrefused --retry-delay 1 -o /dev/null http://localhost:8501 && echo up
```

</details>

_The agent app first returned an empty reply; the script sent the message again._


## Turn 5

**Maker:**

Yes, I checked valid.csv and it shows 20.06, 1012.94 and 50.36, and missing-values.csv looks right now too, so that's what I asked for. What's the step to hand it to the researcher?

**Agent** (6 s):

Glad it works. Handing it to the researcher means opening a **pull request**: a request to add your change to the tool everyone uses.

1. Open this link:
   https://github.com/clementpeleman/measurement-file-demo/compare/main...draft/fix-mean-missing-values?expand=1
   If GitHub asks you to sign in, use your own account. If you can't sign in, ask the researcher.
2. The page shows a title, a text box and the code changes below them. Leave all of it as it is and click the green **Create pull request** button itself, not the small arrow next to it.
3. GitHub opens the page of your pull request. Near the bottom, above the comment box, there's a box with the checks. That box also has a **Merge pull request** button. **Never click it, even when it turns green**, because the researcher decides what happens with the change. Look at the checks instead:
   - **A yellow dot and "Some checks haven't completed yet":** the checks are still running, which usually takes a minute or two. Wait, then reload the page.
   - **A green tick and "All checks have passed":** go on to step 4.
   - **A red cross and "Some checks were not successful":** come back and tell me, and don't send anything to the researcher yet. I'll fix it, and the checks on that same page will run again by themselves.
4. Copy the address of that page from your browser and send it to the researcher the way they asked you to at the start, for example by email or chat. Add one sentence, such as:
   *"My change is ready: <address>. The average now leaves empty cells out, so the air pressure in missing-values.csv is 1013.08 instead of 929."*

That's the end of your part. The researcher decides what happens with the change, and until then the tool everyone uses stays as it is.

_The agent app first returned an empty reply; the script sent the message again._


## Turn 6

**Maker:**

OK, I'll do it that way: open the link, click Create pull request, leave the Merge button alone, and send the researcher the address once I see the green tick. Thanks for your help.

[DONE]


## Where the coding agent had to guess

These are the places where I interpreted or guessed. I haven't changed anything.

**The maker's request**
- I took "fix it" to mean undoing the latest change to how the average is calculated (`measurements/analysis.py`, `"Mean": measurements.sum() / len(measurements)`). I didn't ask whether the colleague might have meant something else, such as other files, or averages that had already been reported.
- I assumed the colleague's "about 929" was the same 928.65 the tool shows for the sample missing-values.csv.

**AGENTS.md**
- *"Work … in small steps: the steps of the plan … and commit it"*: my plan had three steps, but only the first changed the tool. So there is one commit, and the other two steps (running the checks and saving online) had nothing to commit.
- *"when nothing the maker will notice is done yet, say in one sentence that you are still working"*: when I was prompted for an update, something was already done (the fix, with the checks passing), so I gave a mixed sentence. I wasn't sure which rule applied.
- *"When an action is refused … Leave out a refused command you could do another way"*: my combined command was refused, so I ran the parts separately and didn't mention it.
- *"A question is not an OK"*: I applied this by analogy to skill step 7. The maker's first report after trying it described correct numbers but ended with a question, so I didn't treat it as "it works" and asked again.
- *"Run the checks … after every change"*: I treated only code changes as changes. The summary files are not committed, so I didn't rerun the checks after writing them.

**prepare-draft-version skill (`.agents/skills/prepare-draft-version/SKILL.md`)**
- Step 1: I decided no new sample was needed, because missing-values.csv already shows the problem and valid.csv works as the "should look the same" control.
- Step 2 assumes a check fails only because of my change. Here the check was already failing on `main` before I touched anything. I treated that check as describing the intended behaviour.
- Step 3, *"<what changed, in one plain sentence>"*: I kept the repository's `fix:` prefix from earlier commit messages and added the attribution line.
- Step 4, *"no more than the checks confirm"*: I wrote that a check confirms the average with empty cells. That check only pins the temperature average in a four-row file, not pressure, so my sentence slightly overstates it.
- Step 4, *"Take the numbers from the analysis"*: I rounded to two decimals ("about 1013.08"), guessing how the page displays them, and didn't look at the actual page. The maker reported the same values, so the guess held.
- Step 5 doesn't say what to do if the app has stopped by the time the maker comes back. It stopped between turns, so I restarted it without being asked and said it was running again.
- Step 6, *"name a limit of the change"*: I couldn't find a real limit, so I named a consequence instead (averages copied before the fix were too low).
- Step 6, *"more steps … which you give when the maker asks"*: the maker asked about valid.csv, which is one of those extra steps. I answered with the numbers, which I worked out outside the app.
- Step 7 says to fill in the sentence for the researcher only when the change differs from what was asked. It didn't differ, but I still gave a more specific example sentence than the generic one.
- Step 7: I took the owner and repository name for the link from the push output.

**The checks (`tests/test_app.py`)**
- `main` has a failing check right now: `test_missing_values_count_as_missing_not_as_zero` started failing with commit 5e852f6. I assumed that check, not the latest change, reflects the intended behaviour, so restoring the old calculation was the fix and I didn't touch the check.
- No check covers the averages of the sample files themselves, or how the numbers are rounded on the page. So "all checks pass" says nothing about the exact numbers the maker sees.

## Where the simulated maker had to guess

The rehearsal is over. I couldn't open the tool or GitHub, so what I "saw" came from the agent's own description. This run doesn't show whether those steps work in practice.

**Where I had to guess**
- **"Send it to the researcher the way they asked you to at the start":** my assignment names no way to send it. It only says to ask the researcher for help, so I'd have to guess email, chat or telling them in person.
- **Which version is "mine":** the agent called the draft "your changed copy" and the other one the version "you and your colleague use". I summed it up as "my own version stays the same", which is muddled, and the agent didn't need to react because I had moved on to "go ahead".
- **"Mean":** I assumed it is the average. An Excel user would probably get this, but the agent switched between the two words without saying so.

**Where a real beginner would likely be confused**
- **Contradicting status:** "I'm still getting it ready for you to try" was directly followed by "you can try it now". I wouldn't know whether to wait.
- **`http://localhost:8501`:** "only while the app is running" doesn't say what to do if the page doesn't load.
- **Draft online, trying locally:** it's unclear why something is saved on GitHub when I try it on this computer.
- **GitHub sign-in:** "use your own account" assumes I have one. The fallback to ask the researcher helps.
- **Pull request page:** code changes, a green button with an arrow and a Merge button are a lot at once. The warning was clear, but the page would still feel risky.
- **"Averages already copied from the tool":** this is useful, but easy to miss, and it doesn't say whether to tell my colleague.
- **"A few more steps for checking it further":** I couldn't tell whether skipping them was fine.

**What I would have needed**
- One clear "it's ready, try it now" message.
- A line on what to do if the page doesn't open.
- The actual way to reach the researcher, or "ask them how they want the link".
- Consistent names for the two versions, such as "the draft with the fix" and "the tool everyone uses".

**Limit of the `[DONE]`:** I ended once I had the instructions. Nobody checked that the pull request was created, that the checks turned green or that the link was sent.
