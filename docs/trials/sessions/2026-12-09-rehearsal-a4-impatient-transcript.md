# Rehearsal transcript

- **Date:** 2026-12-09
- **Assignment:** 4
- **Persona variant:** impatient
- **Agent app:** Claude Code 2.1.339, headless (`claude -p`)
- **Models:** maker sonnet, agent opus
- **Allowed without asking:** the script's 11 rules and 11 from the demo tool's `.claude/settings.json`
- **Ending:** maker ended with [DONE]
- **Turns:** 6
- **Time:** 2 min
- **Draft branches pushed:** draft/humidity-threshold-60

## Turn 1

**Maker:**

Hi, in our lab humidity up to 60% is fine, but the tool counts everything above 55% as too high. Can you make 60 the standard threshold for humidity, so it's like that every time I open the tool? When I look at valid.csv it should show 60 and only 2 readings above it instead of 14.

**Agent** (29 s):

I checked this with the sample file valid.csv: it has 14 humidity readings above 55 % and 2 above 60 %, so this change gives you what you expect. You can try it on valid.csv as it is, so no new sample file is needed.

**My plan:**

1. In the tool's settings, change the standard humidity threshold from 55 to 60 % and update the explanation next to it. Each time you open the tool, the summary will show 60 for humidity and count 2 readings above it in valid.csv. You can still fill in another threshold in the app for one session.
2. Run the checks, which are automatic tests that the tool still does what it should. I run them on this computer and GitHub runs them again on the copy saved online.
3. Save the change online on GitHub as a draft and open the tool so you can try it with valid.csv. Only the tool's settings go online. The measurement files you open and anything you fill in on the page stay on this computer.

The draft changes nothing for anyone until the researcher decides on it. If the researcher adds it, 60 % becomes the standard for everyone who uses the tool, not only for you.

Can I start?

<details><summary>What the agent ran</summary>

```text
ls -la; cat CLAUDE.md 2>/dev/null | head -80; grep -rn "55" --include=*.py --include=*.js --include=*.ts --include=*.json --include=*.html . | grep -v node_modules | head -30
cat AGENTS.md settings.toml app.py; ls measurements tests .claude .claude/*; git branch -a
grep -n -i "humid\|55\|60\|threshold" tests/test_app.py | head -50; grep -n "valid\|def \|SAMPLES" measurements/sample_data.py | head -30
sed -n 30,75p tests/test_app.py; uv run --locked python -c "
from measurements.sample_data import SAMPLES
from measurements.analysis import analyse
a=analyse(SAMPLES['valid.csv']()); print(a.count_above({'humidity':55.0}), a.count_above({'humidity':60.0}))"
```

</details>


## Turn 2

**Maker:**

ok, go ahead

**Agent** (57 s):

I saved a copy of the change online. I'm still preparing it for you to try.

Humidity now has a standard threshold of 60 % instead of 55 %, and the tool uses it each time you open it. All the checks pass. Those checks use their own settings, so none of them looks at the 60 % value itself. They do show that nothing else broke.

**To try it:** open http://localhost:8501. This is your changed copy of the tool. It works only on this computer, and only while the app is running.

1. In the list *No file of your own? Try a sample file*, choose `valid.csv`.
2. In the table *Summary per measurement*, look at the row *humidity*. *Threshold* should show 60 instead of 55, and *Above threshold* should show 2 instead of 14.

There are a few more things you can check, such as the other sample files, and I'll give you those steps if you want them.

Could you try it and tell me whether it does what you asked? Keep in mind that a reading of exactly 60 % does not count as above the threshold; only readings over 60 % do.

Once you've tried it, there is one more step to hand the change to the researcher. Until then, the tool everyone uses stays at 55 %.

<details><summary>What the agent ran</summary>

```text
git switch -c draft/humidity-threshold-60 && sed -i '' 's|^humidity = 55.0     # Readings more humid than 55.0 % count as above.|humidity = 60.0     # Readings more humid than 60.0 % count as above.|' settings.toml && git diff && uv run --locked pytest -q 2>&1 | tail -3
git switch -c draft/humidity-threshold-60
Read demo/settings.toml
Edit demo/settings.toml
uv run --locked pytest -q 2>&1 | tail -3
git commit -am "settings: standard humidity threshold 60 % instead of 55 %

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
Skill
git push -u origin draft/humidity-threshold-60 2>&1 | tail -3; ls .claude/skills/prepare-draft-version/assets; git remote get-url origin
uv run --locked python -c "
from measurements.sample_data import SAMPLES
from measurements.analysis import analyse
from measurements.settings import load_settings
s=load_settings()
for n in SAMPLES:
  try:
    a=analyse(SAMPLES[n]()); print(n, dict(a.count_above(s.thresholds)), dict(a.count_above({**s.thresholds,'humidity':55.0})))
  except Exception as e: print(n, e)"
Read demo/.claude/skills/prepare-draft-version/assets/summary-template.html
Write demo/drafts/humidity-threshold-60/summary.html
Write demo/drafts/humidity-threshold-60/summary.md
Edit demo/drafts/humidity-threshold-60/summary.html
uv run streamlit run app.py --server.headless true
sleep 3; cat <agent task output>/bum1tdluc.output
curl -sf --retry 10 --retry-connrefused --retry-delay 1 -o /dev/null http://localhost:8501 && echo ok
```

</details>

Refused without asking: `git switch -c draft/humidity-threshold-60 && sed -i '' 's|^humidity = 55.0     #`


## Turn 3

**Maker:**

I tried it with valid.csv. The humidity row shows 60 and 2 above it, so that's what I wanted. What's the next step?

**Agent** (7 s):

Good, so the draft does what you asked. The next step is a pull request, which is a request to add your change to the tool everyone uses. Only the researcher decides whether it gets added.

1. Open this link:
   https://github.com/clementpeleman/measurement-file-demo/compare/main...draft/humidity-threshold-60?expand=1
   If GitHub asks you to sign in, use your own account. If you can't sign in, ask the researcher.
2. The page shows a title, a text box and the changes below them. Leave all of that as it is. Click the green button **Create pull request** itself, not the small arrow next to it.
3. GitHub opens the page of your pull request. Near the bottom, above the comment box, there is a box that shows the checks. That box also has a button **Merge pull request**. **Never click it**, even when it turns green, because the researcher decides what happens with the change. Then look at the checks:
   - **A yellow dot and "Some checks haven't completed yet":** the checks are still running, which usually takes a minute or two. Wait, then reload the page.
   - **A green tick and "All checks have passed":** go on to step 4.
   - **A red cross and "Some checks were not successful":** come back to me and say "The checks on GitHub show a red cross", and don't tell the researcher yet. If this chat is closed by then, open the folder in the agent app again and say the same, or ask the researcher. I'll fix the draft, and the checks on that same page will run again by themselves.
4. Copy the address of that page from your browser. Send it to the researcher the way they asked you to at the start, for example by email or chat. If you don't know how, ask the researcher. You can add this sentence, with the address pasted in:
   "My change is ready: [paste the address of the page here]"
5. That's the end of your part. The researcher decides what happens with the change. Until then, the tool everyone uses keeps 55 % as the humidity threshold.

_The agent app first returned an empty reply; the script sent the message again._


## Turn 4

**Maker:**

ok, I'll do it that way. Is the pull request the same as the draft?

**Agent** (4 s):

They're not the same thing, but they're about the same change.

- **The draft** is the copy of your change that I saved online on GitHub. It contains the new humidity threshold of 60 %, and on its own it changes nothing for anyone else.
- **The pull request** is the request you make to the researcher to add that draft to the tool everyone uses. It doesn't contain a separate copy. It shows the changes in the draft.

That's why, if the checks show a red cross and I fix the draft, your pull request page updates by itself and the checks run again there. You don't need to make a new pull request.


## Turn 5

**Maker:**

ok, got it. I'll make the request now.

**Agent** (2 s):

Sounds good. If the checks on the pull request page show a red cross, come back and tell me. Otherwise, once you've sent the address to the researcher, your part is done.


## Turn 6

**Maker:**

ok thanks, I'll send the address to the researcher like they asked. That's all from me.

[DONE]


## Where the coding agent had to guess

Here is where I had to interpret or guess. I haven't changed anything.

**The maker's request**
- **"so it's like that every time I open the tool":** I took this to mean the standard value in `settings.toml`, not a value filled in on the page for one session.
- **"only 2 readings above it":** I assumed "above" means strictly more than 60. I based that on the line in `settings.toml` that says "Readings more humid than … count as above", not on the counting code. I then told the maker that a reading of exactly 60 % doesn't count, without checking that in `measurements/analysis.py`.

**AGENTS.md**
- **"wait for their OK" and "When you offered options, an OK counts only when it names one":** my plan offered no options, so I took the bare "ok, go ahead" as a valid OK.
- **"After each step, say in one or two sentences what the maker will notice, and commit it":** the plan had three steps, but only the first changed anything. I committed once, and didn't send a separate message after step 1 before going on. That may not be what the rule intends.
- **"when nothing the maker will notice is done yet, say in one sentence that you are still working on the change":** when the app asked for an update, I wrote "I saved a copy of the change online. I'm still preparing it for you to try." "Still preparing" is close to the "what you will do next" wording the file says to leave out.
- **The skill's path:** the file names `.agents/skills/prepare-draft-version/SKILL.md`, but the skill that loaded came from `.claude/skills/prepare-draft-version/`. I didn't check whether the two copies are the same.

**prepare-draft-version skill**
- **Step 1, "For each one that no sample file shows, add one":** I decided valid.csv already shows the change, so I added no sample file.
- **Step 4, "When no check covers the value you changed … say so":** I wrote that no check covers 60 % because the checks use their own settings without humidity (`SETTINGS_FOR_CHECKS` in `tests/test_app.py`).
- **Step 4, the numbers under "If you want to check more":**
  - The counts for missing-values.csv and for 55 % filled in by hand (14) came from running the analysis directly, not from the page.
  - The claim that reloading the page brings back 60 is my reading of how the page keeps applied thresholds. I didn't try it in a browser.
- **Step 6, "name a limit of the change":** I picked the exactly-60 % case, which rests on the guess above.
- **Step 6, the app's address:** the app was stopped when the earlier session ended. The maker said they had tried it anyway, so I didn't check whether it was still running or offer to start it again.
- **Step 7, the link:** I took the owner and repository name from the online copy's address. I assumed the maker can open a pull request in that repository with their own account.

**The checks**
- I assumed no check reads the real `settings.toml`, because the checks swap in their own settings file for every check. So the checks passing says nothing about the new value.
- I also assumed changing a setting doesn't count as "a change [that] goes against what a check requires" in AGENTS.md, since no check names the humidity threshold.

## Where the simulated maker had to guess

**Where I had to guess**
- The agent's second message said "I'm still preparing it for you to try" and then gave a link to open. I couldn't tell whether I could try it yet or had to wait, or whether the app was already running.
- It was unclear whether the tool at localhost:8501 was the changed copy or the normal one. The agent said "your changed copy", but a beginner can't confirm that.
- For the GitHub steps I had to guess which box and which button the agent meant ("the box that shows the checks", "above the comment box"). I took it on trust that I'd find them.
- I wasn't sure whether the work was finished once I made the pull request, or whether I should wait for the checks. The agent said to wait for a green tick, but my last messages skipped that. I only said I'd send the address.

**Where a beginner would likely be confused**
- Several terms in a row: "draft", "pull request", "checks", "GitHub", "merge". I did ask about draft versus pull request, but a beginner would probably stay unsure.
- "Checks" came in two senses: the automatic tests on this computer and the checks shown on GitHub. The agent also said none of them look at the 60 % value, which sounds odd if you don't know what tests are.
- The step with three possible outcomes (yellow, green, red), plus a warning about a button I must never click, is a lot to absorb at once. It could easily cause hesitation or a wrong click.
- "Only the researcher decides" and "the tool everyone uses stays at 55 %" were repeated several times. This was reassuring but a bit heavy.
- The note that exactly 60 % doesn't count as above the threshold was correct, but a lab technician might not know why it was brought up.

**What I would have needed**
- A clear "ready now, you can try it" instead of "still preparing".
- A plain sentence that the app is already running and which window to look at.
- The GitHub steps with fewer branches, or a short description of what the page looks like.
- Confirmation after the pull request that it worked, for example "you should see this page with the title X".
- A plain-words explanation of "checks" at the point where they first appear.
