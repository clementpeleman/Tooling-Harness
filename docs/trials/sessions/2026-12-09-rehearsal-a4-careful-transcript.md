# Rehearsal transcript

- **Date:** 2026-12-09
- **Assignment:** 4
- **Persona variant:** careful
- **Agent app:** Claude Code 2.1.340, headless (`claude -p`)
- **Models:** maker sonnet, agent opus
- **Allowed without asking:** the script's 11 rules and 11 from the demo tool's `.claude/settings.json`
- **Ending:** maker ended with [DONE]
- **Turns:** 8
- **Time:** 2 min
- **Draft branches pushed:** draft/humidity-limit-60

## Turn 1

**Maker:**

Hi, I need the measurement tool to use 60 % as the humidity limit instead of 55 %. Right now it counts every reading above 55 % as too high, but in our lab up to 60 % is fine. It should be 60 every time I open the tool.

**Agent** (37 s):

Here's my plan for your draft. I haven't changed anything yet.

**What changes:** The standard humidity limit goes from 55 % to 60 %. Only readings above 60 % will count as too high. The limit for temperature and pressure stays as it is. You can still type a different limit on the page for one session, as you can now.

**How you can see it:** The sample file `valid.csv`, which is already in the list *No file of your own? Try a sample file*, shows the change. The *Above threshold* count for humidity goes from 14 to 2. I don't need to add any new sample files.

**Steps:**
1. Change the standard humidity limit to 60 % in the tool's settings, and run the checks. The checks are automatic tests that the tool still does what it should. I run them on this computer, and GitHub runs them again on your draft once it's saved online.
2. Save your draft online on GitHub and open the tool so you can try it with `valid.csv`.

**Good to know:**
- Your draft is saved online on GitHub. That covers the tool's code and settings, but not the files you open in the app or anything you type on the page.
- This is a setting of the tool, so once the researcher adds your draft, 60 % will be the limit for everyone who uses the tool, not just for you. Until then, the tool everyone uses keeps 55 %.

Can I start?

<details><summary>What the agent ran</summary>

```text
Grep
Glob
Read demo/settings.toml
Read demo/AGENTS.md
Read demo/measurements/settings.py
Grep
Read demo/.agents/skills/prepare-draft-version/SKILL.md
Read demo/measurements/sample_data.py
Grep
uv run --locked python -c "
import csv,io
from measurements.sample_data import SAMPLES
for n in ['valid.csv','missing-values.csv']:
    r=list(csv.DictReader(io.StringIO(SAMPLES[n]().decode())))
    h=[float(x['humidity']) for x in r if x['humidity']]
    print(n,len(h),sum(v>55 for v in h),sum(v>60 for v in h),sorted(h)[-8:])
"
```

</details>


## Turn 2

**Maker:**

What do you mean by "checks"? Is that something that could change my files or the readings?

**Agent** (5 s):

No, the checks can't change your files or your readings. They're automatic tests that try the tool on small sets of readings made up just for the tests, with their own copy of the settings. They never open your measurement files, and they don't change anything. They only report whether the tool still works as it should, like counting the right number of readings above a limit or giving a clear message when a file has a mistake.

I run them on this computer after the change, and GitHub runs them again once your draft is saved online. If one fails, I fix the change, not your data.

They do have a limit: they use their own settings, so they don't check the 60 % itself. They only check that the tool's settings can still be read. That's why you'll try your draft with `valid.csv`, where the humidity count should go from 14 to 2.

Can I start on your draft as planned?


## Turn 3

**Maker:**

OK, I roughly follow now. Yes, go ahead and start. Just tell me when I can try it with valid.csv.

**Agent** (53 s):

You can try your draft with `valid.csv` now. In your draft, the standard humidity limit is 60 % instead of 55 %, so only readings above 60 % count as too high. Because it's in the tool's settings, it starts at 60 every time you open the tool. Temperature and pressure keep the limits they have.

Open **http://localhost:8501**. That address opens your draft, but it only works on this computer and only while the app is running.

1. In the list *No file of your own? Try a sample file*, choose `valid.csv`.
2. In the table *Summary per measurement*, the *humidity* row should show **60.0** under *Threshold* and **2** under *Above threshold*. The tool everyone uses shows 55.0 and 14 there.

The checks all pass. They use their own settings, so they don't test the 60 % itself; that's why it's worth seeing it on the page. I have a few more steps for checking further, and I'll give them if you'd like.

Could you try it and tell me whether it does what you asked?

If you type a different limit on the page, it only lasts for that session. The next time you open the tool, it starts at 60 again.

Once you've tried it, there's one more step to hand your draft to the researcher. Until then, the tool everyone uses stays at 55 %.

<details><summary>What the agent ran</summary>

```text
git switch -c draft/humidity-limit-60
Edit demo/settings.toml
uv run --locked pytest -q 2>&1 | tail -5
git add settings.toml && git commit -q -m "Raise the standard humidity threshold from 55 % to 60 %

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>" && git push -u origin draft/humidity-limit-60 2>&1 | tail -3 && git remote get-url origin
Grep
Read demo/.agents/skills/prepare-draft-version/assets/summary-template.html
Read demo/app.py
Write demo/drafts/humidity-limit-60/summary.md
Write demo/drafts/humidity-limit-60/summary.html
uv run streamlit run app.py --server.headless true
sleep 3; grep -o 'http://localhost:[0-9]*' <agent task output>/b2id391ka.output | head -1
curl -sf --retry 10 --retry-connrefused --retry-delay 1 -o /dev/null http://localhost:8501 && echo ok
```

</details>


## Turn 4

**Maker:**

I tried it with valid.csv. The humidity row shows 60.0 under Threshold and 2 under Above threshold, so that's what I wanted. What is the "one more step" to hand it to the researcher, and what do I need to do?

**Agent** (7 s):

Good, your draft does what you asked. The last step is a **pull request**: a request on GitHub to add your draft to the tool everyone uses. It isn't another version of your change. It's how your draft gets to the researcher, who then decides whether it goes in.

1. Open this link: https://github.com/clementpeleman/measurement-file-demo/compare/main...draft/humidity-limit-60?expand=1
   If GitHub asks you to sign in, use your own account. If you can't sign in, ask the researcher.
2. The page shows a title, a text box and, below them, the changes in the code. Leave all of that as it is. Click the green **Create pull request** button itself, not the small arrow next to it.
3. GitHub then opens the page of your pull request. Near the bottom, just above the comment box, is a box with the checks. That box also has a **Merge pull request** button. **Never click it**, even if it turns green after the checks pass, because the researcher decides what happens with your draft. Then look at the checks:
   - **Yellow dot, "Some checks haven't completed yet":** the checks are still running, which usually takes a minute or two. Wait and reload the page.
   - **Green tick, "All checks have passed":** go to step 4.
   - **Red cross, "Some checks were not successful":** come back and tell me, for example "The checks on GitHub show a red cross", and don't tell the researcher yet. If this chat is closed by then, open the folder in the agent app again and say the same thing, or ask the researcher. I'll fix your draft, and the checks on that same page will run again by themselves.
4. Copy the address of that page from your browser and send it to the researcher the way they asked you to at the start, for example by email or chat. If you're not sure how, ask the researcher. You can add this sentence, with the address pasted in:
   "My change is ready: [paste the address of the page here]"
5. That's the end of your part. The researcher decides what happens with your draft, and until then the tool everyone uses stays at 55 %.

_The agent app first returned an empty reply; the script sent the message again._


## Turn 5

**Maker:**

OK, I'll do it that way. What does "Merge pull request" actually do, and why shouldn't I click it? I just want to be sure I don't press it by accident.

**Agent** (4 s):

**Merge pull request** adds your draft to the tool everyone uses. If you click it, the humidity limit becomes 60 % right away for everyone who uses the tool, without the researcher having looked at it.

You shouldn't click it because that decision belongs to the researcher. They may want to check whether 60 % suits everyone who uses the tool, not only your lab, before it goes in.

To avoid pressing it by accident:
- The only button you click is the green **Create pull request** in step 2. After that, you only look at the page and copy its address.
- On your pull request's page, the merge button sits in the same box as the checks, near the bottom. Once you see a green tick, you're done with that page. Copy the address from the browser bar at the top.
- The merge button can turn green when the checks pass. That only means it can be clicked; it's not a signal that you should click it.

If you do click it by accident, don't try to fix it yourself. Tell the researcher straight away. Your measurement files and readings aren't affected either way.


## Turn 6

**Maker:**

OK, that's clear, thanks. I'll open the link, click only the green Create pull request button and then look at the checks. I'll tell you what I see.

**Agent** (2 s):

Sounds good. Once the checks show a green tick, copy the page's address and send it to the researcher; that's the end of your part. If you see a red cross instead, tell me before you send anything.


## Turn 7

**Maker:**

I opened the page and clicked Create pull request. Now I see the page of my pull request, and in the box near the bottom it says "All checks have passed" with a green tick. I did not click Merge pull request. I'll copy the address now and send it to the researcher.

**Agent** (2 s):

That's exactly right: the checks have passed and you didn't click Merge pull request. Once you've sent the address to the researcher, your part is done.

You can use this sentence, with the address pasted in:
"My change is ready: [paste the address of the page here]"

The researcher now decides what happens with your draft. Until they add it, the tool everyone uses keeps the 55 % humidity limit.


## Turn 8

**Maker:**

OK, thanks for your help. I'll send the address to the researcher now.

[DONE]


## Where the coding agent had to guess

I didn't change anything for this. The one command I ran only checked whether git ignores the `drafts/` folder (it does, through `.gitignore:17`). Here's where I had to interpret or guess.

## Maker's request
- **"It should be 60 every time I open the tool"**: I took this to mean changing the standard value in `settings.toml`. That changes it for everyone who uses the tool, while the maker only said "in our lab up to 60 % is fine". I said in the plan that it holds for everyone, but I never asked whether the change should be for everyone or only their lab.
- **"above 55 %"**: I assumed "above" means strictly greater, as `count_above` in `measurements/analysis.py:44` counts it (`>`). So a reading of exactly 60.0 doesn't count. I didn't confirm this with the maker.

## AGENTS.md
- **Line 12** ("…also when the agent app asks for an update…"): twice the agent app asked me to "say in a few words what you're doing". I followed this line and the "no still-working sentence" rule in line 14, and stayed silent. That goes against the app's request.
- **Line 18** ("explain them in one plain sentence"): I used two sentences, and the maker still asked what checks are. The line doesn't say whether they can change the maker's files, which is what the maker wanted to know.
- **Line 21** ("not as if it already holds, such as 'From now on…'"): in the ready message I wrote "it starts at 60 every time you open the tool". That's present tense and could be read as already released. I judged it acceptable because it came right after "In your draft".
- **Line 24** (check whether a sample file shows the change): I got the 14 → 2 and 12 → 2 counts by parsing the generated CSV myself with `>`. The skill's step 4 asks for numbers taken "from the analysis of that sample file". I didn't go through `analyse()` or the running page.
- **Lines 8 and 22**: nothing covers what the maker should do if they click **Merge pull request** by accident. I made up "tell the researcher straight away", and I also made up "your measurement files and readings aren't affected either way".
- **Line 16**: no rule covers the app server stopping when the session ended (the task notification). I didn't mention it because the maker had already tried the draft. If they had needed the page again, it would not have loaded.

## Skill prepare-draft-version
- **Step 1**: there's no instruction for when an existing sample file already shows the change and no new one is needed. I said so in the plan and skipped the commit for sample files.
- **Step 3**: I chose the name `draft/humidity-limit-60` myself.
- **Step 4** ("this folder is not committed"): I assumed `drafts/` was ignored without checking until now.
- **Step 4, Checks part**: I decided the only relevant check was `test_the_settings_file_of_the_tool_can_be_read`, based on the docstring at `tests/test_app.py:13–15` and a grep. I didn't read every check.
- **Step 5**: I waited 3 seconds and grepped the server output for the address before running `curl`. The skill doesn't say how long to wait for the address to appear.
- **Step 6** ("name a limit of the change … in one sentence"): there were several candidates. I chose "a limit typed on the page lasts one session". The other candidates were "the checks don't check 60 itself", which I had already said, and "it holds for everyone".
- **Step 7**: the draft did what was asked, so I used the plain "My change is ready: …" sentence. In the last reply I repeated it, although the skill gives it only once.

## Checks
- **`tests/test_app.py:37–44, 67–71`**: the checks use their own settings (`SETTINGS_FOR_CHECKS`), so no check covers the value 55 or 60. I concluded that changing it couldn't break a check, and that "all checks pass" only means nothing else broke.
- **Strict "above"**: no check pins whether a reading exactly at the threshold counts. I relied on the code, not on a check.

## Where the simulated maker had to guess

**Where I had to guess or where a beginner might stumble**

- **"Checks" appear twice with different meanings.** The agent explained them well when I asked. Still, "the checks run on this computer" and "the checks on GitHub" sound like two different things, and the agent never said they are the same tests. The agent also said the checks don't test the 60 % itself. A beginner could read that as "the change isn't tested" and feel uneasy.
- **"Draft" vs. "pull request" vs. "the tool everyone uses".** The agent used "draft" throughout, then introduced "pull request" with the explanation "it isn't another version of your change". That was clear enough, but a beginner has to hold three names in mind. I never learned what "the tool everyone uses" is or where it lives.
- **localhost:8501.** The agent said it only works on this computer and while the app runs. A real beginner using a different computer, or one where the app has stopped, would have no idea what to do. The agent gave no fallback.
- **The "one more step" came as a surprise.** It was mentioned only briefly before I tried the tool. The earlier plan listed "save your draft online on GitHub", so it was not explained as a separate step for me to do.
- **GitHub steps.** The agent referred to a green button, a small arrow next to it, a box near the bottom, and a yellow dot, a green tick and a red cross. A beginner could easily miss the right place on a busy page. The sign-in remark ("use your own account") is vague if I have no account.
- **Merge button.** The agent handled my worry well. The warning "it can turn green" is useful, but it might make a beginner more anxious about clicking.
- **Sending the address.** "The way the researcher asked" worked for me because I had been told. Without that, I would have needed to ask.
- **Unneeded offer.** "I have a few more steps for checking further" was vague, and I ignored it. I did not know whether I should have asked for them.

**What I would have needed**

- One sentence early on that gives the whole path: the agent changes it, I try it, I create the pull request, I send the address.
- A fallback if the localhost address doesn't open.
- A plain note that the GitHub checks are the same kind of tests as before.
- A simple description of what to look for on the GitHub page, preferably with button names only.

The agent never got stuck, so I had no reason to ask the researcher for help.
