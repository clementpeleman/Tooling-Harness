# Rehearsal transcript

- **Date:** 2026-12-07
- **Assignment:** 1
- **Persona variant:** impatient
- **Agent app:** Claude Code 2.1.337, headless (`claude -p`)
- **Models:** maker sonnet, agent opus
- **Allowed without asking:** the script's 11 rules and 11 from the demo tool's `.claude/settings.json`
- **Ending:** maker ended with [DONE]
- **Turns:** 4
- **Time:** 3 min
- **Draft branches pushed:** draft/filter-by-date

## Turn 1

**Maker:**

Hi, I often only care about the readings from one day, but the tool always shows everything in the file. Can I pick a period, from one date to another, so the summary and the chart only use those readings?

**Agent** (16 s):

Yes, I can add that. Here's my plan:

**What you'll get**
- Once a file is loaded, a **period picker** shows up with a "from" date and a "to" date. They start at the first and last day in the file, so nothing changes until you move them.
- To look at one day, set both dates to that day. The summary table (including the "above threshold" counts) and the charts then use only that day's readings.
- The page says how many readings are in the period, for example "24 of 48 readings". If no readings fall in the period, it tells you that in plain words instead of showing an empty table.
- The thresholds and notes you fill in stay as they are when you change the period.

**How you can try it**
The sample file **valid.csv** has readings over two days, 1 and 2 January 2026. Pick only 1 January and you should see 24 of 48 readings, and the charts should stop at midnight. You won't need a new sample file.

**Where it goes**
I'll work in small steps on a separate draft copy and run the checks after each one. When it's done, the change is saved online on GitHub as a draft. Only the tool's code and settings go there. The measurement files you open in the app and what you fill in on the page don't. Nothing becomes part of the main version unless a person decides to release it.

One question: is picking whole days enough, or do you sometimes need to pick times within a day too, such as 08:00 to 17:00?

Shall I start?

<details><summary>What the agent ran</summary>

```text
git ls-files && cat CLAUDE.md README* 2>/dev/null | head -100
cat AGENTS.md app.py measurements/analysis.py measurements/sample_data.py tests/test_app.py
Read <agent tool output>
cat app.py | sed -n 20,400p; cat measurements/sample_data.py; cat .agents/skills/prepare-draft-version/SKILL.md | head -40
```

</details>


## Turn 2

**Maker:**

ok, whole days is fine, go ahead

**Agent** (128 s):

Quick update: the period picker is in place and I'm now adding checks for it.

All checks pass. Next I'll update the instructions for the tool and commit.

Now the written summary and starting the app.

I've added the period picker, and a draft version is ready to try at **http://localhost:8501**. All the checks pass, and a copy of the change is saved online as a draft. It's not part of the main version of the tool.

**What changed**
Once a file is loaded, a new **Period** section has a *From* date and a *To* date, and both days count. The summary, the *Above threshold* counts and the charts use only the readings in that period. The dates start at the first and last day in the file, so the page looks the same as before until you change them. A line under the dates says how many of the file's readings are in the period. If *From* is after *To*, or no readings fall in the period, the page tells you so. Thresholds and notes you've applied stay when you change the period.

**How to try it**
1. In *No file of your own? Try a sample file*, choose **valid.csv**. The line under the dates says "48 of 48 readings are in this period". For temperature, *Mean* is 20.06 and *Above threshold* is 12, the same as before this change.
2. Set *To* to 1 January 2026. The line now says "24 of 48 readings". For temperature: *Count* 24, *Minimum* 16.6, *Maximum* 23.0, *Mean* 20.05, *Above threshold* 7. Pressure's *Above threshold* shows 0. The charts end at the end of 1 January.
3. Set *From* to 2 January 2026, which is after *To*. A yellow message points this out, and the summary and charts are hidden.
4. Set *To* back to 2 January 2026. You see only the second day, 24 of 48 readings.
5. Choose **missing-values.csv** and set both dates to 1 January 2026. Temperature shows *Count* 23 and *Missing* 1. Pressure and humidity show *Count* 22 and *Missing* 2.

The checks don't cover how the date fields look or feel in the browser, such as the calendar that opens when you click a date. Please look at that yourself.

If the page doesn't load, tell me and I'll start the app again.

Could you try it and tell me whether it does what you wanted?

<details><summary>What the agent ran</summary>

```text
cat measurements/analysis.py && sed -n 1,80p tests/test_app.py && grep -n "def test" tests/test_app.py && git checkout -b draft/filter-by-date
Read demo/tests/test_app.py
python3 - <<'EOF'
from pathlib import Path
p = Path("measurements/analysis.py")
s = p.read_text()
s = s.replace("""import re
from collections.abc import Mapping
from dataclasses import dataclass
""", """import re
from collections.abc import Mapping
from dataclasses import dataclass
from datetime import date
""")
s = s.replace("""            dtype="Int64",
        )
""", """            dtype="Int64",
        )

    @property
    def first_day(self) -> date:
        \"\"\"The day of the first reading.\"\"\"
        return self.series.index.min().date()

    @property
    def last_day(self) -> date:
        \"\"\"The day of the last reading.\"\"\"
        return self.series.index.max().date()

    def for_period(self, first_day: date, last_day: date) -> "Analysis":
        \"\"\"The analysis of only the readings from first_day up to and including last_day.

        The summary may have a Count of zero for every measurement when no
        reading falls in the period.
        \"\"\"
        days = self.series.index.date
        in_period = (days >= first_day) & (days <= last_day)
        series = self.series[in_period]
        return Analysis(summary=_summarise(series), series=series)
""")
s = s.replace("""    summary = pd.DataFrame(
        {
            "Count": measurements.count(),
            "Missing": measurements.isna().sum(),
            "Minimum": measurements.min(),
            "Maximum": measurements.max(),
            "Mean": measurements.mean(),
        }
    )
    summary.index.name = "Measurement"

    series = measurements.set_index(timestamps)
    return Analysis(summary=summary, series=series)
""", """    series = measurements.set_index(timestamps)
    return Analysis(summary=_summarise(series), series=series)


def _summarise(measurements: pd.DataFrame) -> pd.DataFrame:
    \"\"\"One row per measurement with Count, Missing, Minimum, Maximum and Mean.\"\"\"
    summary = pd.DataFrame(
        {
            "Count": measurements.count(),
            "Missing": measurements.isna().sum(),
            "Minimum": measurements.min(),
            "Maximum": measurements.max(),
            "Mean": measurements.mean(),
        }
    )
    summary.index.name = "Measurement"
    return summary
""")
p.write_text(s)
EOF
git diff --stat
Edit demo/measurements/analysis.py
Edit demo/measurements/analysis.py
Edit demo/measurements/analysis.py
Edit demo/app.py
sed -n 590,700p tests/test_app.py
cat >> tests/test_app.py <<'EOF'


TWO_DAYS = (
    b"timestamp,temperature,pressure\n"
    b"2026-01-01T12:00,20.0,1000\n"
    b"2026-01-01T13:00,24.0,1020\n"
    b"2026-01-02T12:00,30.0,1030\n"
)


def choose_period(at: AppTest, start: str, end: str) -> AppTest:
    """Set the From and To dates of the period, like 2026-01-01."""
    by_label(at.date_input, "From", "date field").set_value(pd.Timestamp(start).date())
    by_label(at.date_input, "To", "date field").set_value(pd.Timestamp(end).date())
    at.run()
    assert_no_technical_error(at)
    return at


def test_the_period_starts_as_the_whole_file():
    summary = shown_summary(upload(open_app(), TWO_DAYS))

    assert summary.loc["temperature", "Count"] == 3, (
        "Before a period is chosen, the summary should use every reading."
    )


def test_a_chosen_day_limits_the_summary_to_that_day():
    at = choose_period(upload(open_app(), TWO_DAYS), "2026-01-01", "2026-01-01")

    assert statistics(shown_summary(at), "temperature") == {
        "Count": 2,
        "Missing": 0,
        "Minimum": 20.0,
        "Maximum": 24.0,
        "Mean": 22.0,
    }, "The summary should only use the readings of the chosen day."
    assert any("2 of 3 readings" in caption.value for caption in at.caption), (
        "The page should say how many readings are in the period."
    )
    assert shows_chart(at), "The page shows no chart for the chosen period."


def test_the_last_day_of_the_period_is_included():
    at = choose_period(upload(open_app(), TWO_DAYS), "2026-01-02", "2026-01-02")

    assert shown_summary(at).loc["temperature", "Count"] == 1, (
        "The readings of the 'To' day should be part of the period."
    )


def test_a_period_counts_only_its_readings_above_the_threshold():
    at = choose_period(upload(open_app(), TWO_DAYS), "2026-01-01", "2026-01-01")

    assert shown_summary(at).loc["temperature", "Above threshold"] == 1, (
        "The count above the threshold should only use readings in the period."
    )


def test_a_period_with_from_after_to_says_what_is_wrong():
    at = choose_period(upload(open_app(), TWO_DAYS), "2026-01-02", "2026-01-01")

    assert at.warning and "after the 'To' date" in at.warning[0].value, (
        "The page should say the 'From' date is after the 'To' date."
    )
    assert summary_on_page(at) is None, "The page shows a summary for an empty period."
    assert not shows_chart(at), "The page shows a chart for an empty period."


def test_a_period_without_readings_says_so():
    content = TWO_DAYS + b"2026-01-04T12:00,25.0,1010\n"
    at = choose_period(upload(open_app(), content), "2026-01-03", "2026-01-03")

    assert at.info and "no readings in this period" in at.info[0].value, (
        "The page should say the period has no readings."
    )
    assert summary_on_page(at) is None, "The page shows a summary for an empty period."


def test_applied_thresholds_stay_when_the_period_changes():
    at = apply_thresholds(
        fill_in_threshold(upload(open_app(), TWO_DAYS), "temperature", 19.0, "check")
    )

    summary = shown_summary(choose_period(at, "2026-01-01", "2026-01-01"))

    assert summary.loc["temperature", "Threshold"] == 19.0, (
        "Applied thresholds should stay when the period changes."
    )
    assert summary.loc["temperature", "Note"] == "check", (
        "Notes should stay when the period changes."
    )
    assert summary.loc["temperature", "Above threshold"] == 2, (
        "The count should use the applied threshold and the chosen period."
    )
EOF
uv run --locked pytest -q 2>&1 | tail -20
Edit demo/tests/test_app.py
uv run --locked pytest -q 2>&1 | tail -20
Edit demo/README.md
git add -A && git commit -q -m "feat: choose a period so the summary and charts use only its readings

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>" && git log --oneline -1 && sed -n 40,200p .agents/skills/prepare-draft-version/SKILL.md
uv run --locked python -c "
from datetime import date
from measurements.analysis import analyse
from measurements.sample_data import valid_measurement_file, missing_values_file
from measurements.settings import load_settings
s=load_settings(); print(s.thresholds)
for f in (valid_measurement_file, missing_values_file):
    a=analyse(f())
    for p in [(date(2026,1,1),date(2026,1,2)),(date(2026,1,1),date(2026,1,1))]:
        b=a.for_period(*p); print(f.__name__,p[1],len(b.series)); print(b.summary.round(2)); print(b.count_above(s.thresholds).to_dict())
"; git push -u origin draft/filter-by-date 2>&1 | tail -3
Read demo/.agents/skills/prepare-draft-version/assets/summary-template.html
uv run streamlit run app.py --server.headless true
Write demo/drafts/filter-by-date/summary.md
Write demo/drafts/filter-by-date/summary.html
cat <agent task output>/bybvygnzx.output; curl -sf --retry 10 --retry-connrefused --retry-delay 1 -o /dev/null http://localhost:8501 && echo up
```

</details>

Refused without asking: `python3 - <<'EOF'`, `cat >> tests/test_app.py <<'EOF'`


## Turn 3

**Maker:**

tried it with valid.csv, picked 2 January for both and it counts 24 now instead of 48, charts only show that day too. that's what I wanted, so what do I do now?

**Agent** (6 s):

Good to hear it works. A draft isn't part of the tool everyone uses yet. To get it added, you ask for that with a **pull request**, which is a request to add your change to that tool. Here's how:

1. Open this link: https://github.com/clementpeleman/measurement-file-demo/compare/main...draft/filter-by-date?expand=1
   If GitHub asks you to sign in, use your own account. If you can't sign in, ask the researcher.
2. The page shows a title, a text box and the changes in the code below them. Leave all of it as it is. Click the green **Create pull request** button itself, not the small arrow next to it.
3. GitHub opens the page of your pull request. Near the bottom, just above the comment box, a box shows the checks:
   - **Yellow dot**, "Some checks haven't completed yet": the checks are still running, usually for a minute or two. Wait, then reload the page.
   - **Green tick**, "All checks have passed": go on to step 4.
   - **Red cross**, "Some checks were not successful": come back and tell me before you tell the researcher. I'll fix the draft, and the checks on that same page will run again by themselves.
4. Copy the page's address from your browser and send it to the researcher with one sentence, such as "My change is ready: <address>".

The same box also has a green **Merge pull request** button. Don't click it, even when the checks pass. The researcher decides what happens with the change.

The app you tried has stopped running. That's fine, because you don't need it for these steps. If you want to look at it again, just ask and I'll start it.

_The agent app first returned an empty reply; the script sent the message again._


## Turn 4

**Maker:**

ok, I'll open that link, click the green button, wait for the green tick and send the address to the researcher, and leave the merge button alone. Thanks!

[DONE]


## Where the coding agent had to guess

Here are the places where I had to interpret or guess, by source.

**The maker's request**
- **"Pick a period, from one date to another":** I took this as two separate date fields, *From* and *To*, with both days included. A single range picker or start and end times would also fit. I asked about whole days against times, but not about the kind of field or whether the last day counts.
- **"The summary and the chart":** I took this to include the *Above threshold* counts. I also assumed the threshold table should keep showing every measurement and keep what was applied.
- **Behaviour for an empty or reversed period:** I chose to hide the summary and charts and show a message. The maker didn't ask for this, and I didn't ask first.
- **The "24 of 48 readings" line:** I added this myself. It was in the plan the maker agreed to, but they didn't ask for it.

**AGENTS.md**
- **"After each step, say in one or two sentences what the maker will notice, and commit it":** my plan had no numbered steps, so I made one commit for the whole change. A different reading would split it into analysis, page and instructions.
- **"Run the checks … after every change":** I ran them once, after the code and the new checks were both in place, and not after each edit.
- **"Never change or remove a check to make it pass":** I read this as allowing new checks, so I added seven checks to `tests/test_app.py`.
- **"Leave out code and commands":** I wasn't sure whether the progress message the system asked me for ("Quick update: … adding checks") counts as talking about how I work.
- **"Name a file only when the maker opens or chooses it in the app":** I gave the online link in the release steps. That link contains the repository and branch name, which the skill requires.

**prepare-draft-version skill**
- **Step 1, "List what the maker should see change, and pick a sample file for each":** I decided the two days in `valid.csv` were enough and added no new sample file. Nothing shows a file with many days or a period with no readings, so the "no readings in this period" message can't be tried from the sample list.
- **Step 4, "Write dates the way a maker reads them":** in the summary I still wrote "2026/01/01", because that's how Streamlit shows the date fields on the page. I guessed that matching the page mattered more.
- **Step 4, "Take the numbers from the analysis of that sample file":** I worked them out with the settings in `settings.toml` (temperature threshold 22.0). If the maker had changed that file, the *Above threshold* numbers would be different.
- **Step 5, starting the app:** the skill doesn't say what to do when the app stops before the maker has tried it. Here it stopped after they had tried it, so I only mentioned it.
- **Step 7, the link `https://github.com/<owner>/<repository>/compare/…`:** I took the owner and repository name from the push output (`clementpeleman/measurement-file-demo`), not from a setting.
- **Step 7, "Explain 'pull request' once … and leave out 'branch'":** the link itself contains `draft/filter-by-date`. I left that in because the link wouldn't work without it.

**The checks (`tests/test_app.py`)**
- **The opening note, "A maker can then add a part to the page, such as a filter, without breaking checks":** I took this as permission to add a filter, and assumed `summary_on_page` (the table with a Count column) would still find exactly one table.
- **`shown_error`, which says there's no summary and no chart next to an error:** I chose `st.warning` and `st.info` for the period messages and not `st.error`. That way they don't look like a broken-file error to these checks. That was a design guess.
- **Finding the new date fields:** the checks find page parts by label. I found the date fields by the labels "From" and "To". "To" is short and could match another label that someone adds later.
- **The reversed-period check:** it goes through Streamlit's date fields with `min_value` and `max_value`. I assumed AppTest would accept dates set out of order without making them valid on its own. That assumption held, because the check passes.

## Where the simulated maker had to guess

**Where I had to guess**
- **The plan:** I approved it without really reading it, as my role required, so I can't say it was understood. "Draft copy", "checks" and "saved online on GitHub" would have meant little to me.
- **Trying it:** I wasn't told how to get to the tool beyond a `localhost` address. I assumed I should click it and the page would open.
- **Dates:** my goal was 2 January only, but the steps led there through 1 January and a deliberate wrong order. I took step 4 as the one that mattered, or just set both dates myself.

**Where a real beginner would likely be confused**
- **Progress messages:** "commit" appeared without explanation.
- **Length of the test steps:** there were five steps with many numbers, and a second file I hadn't asked about. Someone in a hurry would skip most of it.
- **"A draft version is ready" and "the app has stopped running":** it's unclear what "the app" is compared with "the tool", and why it stopped right after I was using it.
- **GitHub sign-in:** "use your own account" assumes I have one. The fallback to ask the researcher helps.
- **The pull request page:** it shows a lot of code, with buttons I don't know. "Leave all of it as it is" and the warning about the merge button help, but having a merge button right there is still risky for someone clicking quickly.
- **Red cross:** "come back and tell me" assumes this chat is still open and that I know what to copy back.
- **"The tool everyone uses":** I hadn't realised other people used it, or that my change wasn't in it yet. A hurried user might think "it works" means finished and never open the link.

**What I would have needed**
- A short "do this" test first: choose `valid.csv`, set both dates to 2 January, expect 24. Extra cases could come after, marked optional.
- One plain sentence near the top of the final message saying that I still have a step to do after trying it.
- No words like "commit" in progress updates.
- A line on what to do if I don't have a GitHub account or can't find the green button.

The final GitHub steps were clear enough to follow. I only said I would do them, so this rehearsal didn't test whether they work on the real page.
