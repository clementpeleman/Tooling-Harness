# Issue tracker: GitHub

Issues and specs live in GitHub Issues for
`clementpeleman/Tooling-Harness`. Use the `gh` CLI from this repo.

## Conventions

- Before creating issues, verify the target with
  `gh repo view --json nameWithOwner`.
- Create: `gh issue create --title "..." --body-file <file>`.
  Use a temporary Markdown file for multiline bodies.
- Read: `gh issue view <number> --json number,title,body,labels,comments`.
- List: `gh issue list --state open --json number,title,body,labels`.
  Add label and state filters as needed.
- Comment: `gh issue comment <number> --body-file <file>`.
- Apply labels: `gh issue edit <number> --add-label "<label>"`.
- Remove labels: `gh issue edit <number> --remove-label "<label>"`.
- Close: post the explanation as a separate comment, then run
  `gh issue close <number>`. This also preserves explanations for
  issues that were already closed.
- Use the role mappings in `triage-labels.md`.

File issues only in this repository. Never file them in the upstream
skills repository.

## Parent issues and blockers

Prefer native GitHub sub-issues and issue dependencies when available.
Use commands supported by the installed `gh` version.

If unavailable:
- Put `Part of #<parent>` at the top of each child issue.
- Maintain a task list linking children in the parent issue.
- Put `Blocked by: #<number>, #<number>` at the top of blocked issues.

An issue is unblocked when every blocker is closed.

## Pull requests as a triage surface

**PRs as a request surface: no.**

## Skill operations

When a skill says "publish to the issue tracker", create a GitHub issue.
When it says "fetch the relevant ticket", read the referenced issue.

## Wayfinding operations

- Map: one issue labelled `wayfinder:map`, containing Notes,
  Decisions-so-far, and Fog.
- Children: linked issues labelled `wayfinder:<type>`, where type is
  `research`, `prototype`, `grilling`, or `task`.
- Create missing wayfinder labels when first needed.
- Frontier: open children with no open blockers and no assignee;
  choose the first in map order.
- Claim: assign the issue with `gh issue edit <number> --add-assignee @me`
  before starting work.
- Resolve: comment with the answer, close the child, then append a
  summary and link to the map's Decisions-so-far.
