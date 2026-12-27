#!/usr/bin/env bash
# SessionStart: give the agent the current branch, dirty files and last CI status up front,
# so it starts from reality instead of guessing.
cd "${CLAUDE_PROJECT_DIR:-$(pwd)}" || exit 0
echo "## Session context"
echo "- branch: $(git branch --show-current 2>/dev/null)"
echo "- uncommitted: $(git status --porcelain 2>/dev/null | wc -l | tr -d ' ') file(s)"
if command -v gh >/dev/null; then
  gh run list -L 1 --json workflowName,conclusion,headBranch \
    -q '.[0] | "- last CI: \(.workflowName) on \(.headBranch) → \(.conclusion // "running")"' 2>/dev/null
fi
exit 0
