#!/bin/bash
# Move the six assignment tags of the demo tool to its new main version.
#
# Run from a clone of measurement-file-demo, after a merge to main:
#
#   move-assignment-tags.sh <main commit before the merge>          # dry run
#   move-assignment-tags.sh <main commit before the merge> --push   # move them online
#
# Tags 1, 4 and 6 move to main. Tags 2, 3 and 5 get their old commit
# cherry-picked onto main, with its message. Each new starting state is checked
# against the table in maker-assignments.md (2 and 5 fail on their one check,
# the others pass) and must differ from the old tag only in the merged files.
# Written for macOS bash 3.2: no associative arrays.
set -euo pipefail
OLD_MAIN=$1
PUSH=${2:-}
git fetch -q origin --tags --force
NEW_MAIN=$(git rev-parse origin/main)
MERGED=$(git diff --name-only "$OLD_MAIN" "$NEW_MAIN" | sort)
echo "Merged files:"; echo "$MERGED" | sed 's/^/  /'
expect() { case $1 in
  2) echo "test_missing_values_count_as_missing_not_as_zero" ;;
  5) echo "test_unreadable_file_says_what_is_wrong[reading without a timestamp]" ;;
  *) echo pass ;; esac; }
WT=$(mktemp -d)/starting-state
trap 'rm -rf "$WT"; git worktree prune' EXIT
for n in 1 2 3 4 5 6; do
  old=$(git rev-parse "assignment-$n^{commit}")
  rm -rf "$WT"; git worktree prune
  git worktree add -q --detach "$WT" "$NEW_MAIN"
  if [[ $n == 2 || $n == 3 || $n == 5 ]]; then
    (cd "$WT" && git cherry-pick "$old" >/dev/null 2>&1) || { echo "cherry-pick failed for $n"; exit 1; }
  fi
  new=$(cd "$WT" && git rev-parse HEAD)
  diffnames=$(git diff --name-only "$old" "$new" | sort)
  if [[ "$diffnames" != "$MERGED" ]]; then echo "assignment-$n: differs in other files:"; echo "$diffnames"; exit 1; fi
  # pytest fails on purpose for 2 and 5: keep the output, not the exit code.
  out=$(cd "$WT" && { uv run --locked pytest -q 2>&1 || true; } | tail -15)
  # A FAILED line may come without " - message".
  failed=$(echo "$out" | grep '^FAILED' | sed -e 's/ - .*$//' -e 's/^FAILED [^:]*:://' || true)
  if [[ $(expect $n) == pass ]]; then
    [[ -z "$failed" ]] || { echo "assignment-$n: unexpected failures: $failed"; exit 1; }
    result="all pass"
  else
    [[ "$failed" == "$(expect $n)" ]] || { echo "assignment-$n: expected only $(expect $n), got: $failed"; echo "$out"; exit 1; }
    result="1 fails: $failed"
  fi
  git tag -f -a "assignment-$n" -m "Starting state of maker assignment $n." "$new" >/dev/null
  echo "assignment-$n: ${old:0:7} -> ${new:0:7}, $result, differs only in merged files"
done
if [[ "$PUSH" == --push ]]; then
  git push -q --force origin assignment-1 assignment-2 assignment-3 assignment-4 assignment-5 assignment-6
  echo "Tags pushed."
fi
