#!/usr/bin/env bash
# Stop: run the project's fast checks before the agent declares the task done.
# The command comes from `.claude/quality-gate` (one shell line), else `make check-fast`, else nothing.
# Exit 2 returns the failure output to the agent so it keeps working instead of stopping.
input=$(cat)
active=$(python3 -c 'import json,sys;print(json.loads(sys.argv[1] or "{}").get("stop_hook_active",False))' "$input")
[[ "$active" == "True" ]] && exit 0            # already retried once: never loop forever
root="${CLAUDE_PROJECT_DIR:-$(pwd)}"; cd "$root" || exit 0
git diff --quiet HEAD 2>/dev/null && [[ -z $(git ls-files --others --exclude-standard 2>/dev/null) ]] && exit 0  # nothing changed
if [[ -f .claude/quality-gate ]]; then cmd=$(head -1 .claude/quality-gate)
elif grep -qE '^check-fast:' Makefile 2>/dev/null; then cmd="make check-fast"
else exit 0; fi
if ! out=$(bash -c "$cmd" 2>&1); then
  echo "Quality gate failed (\`$cmd\`). Fix the cause, don't bypass it:" >&2
  echo "$out" | tail -40 >&2
  exit 2
fi
exit 0
