#!/usr/bin/env bash
# PostToolUse(Edit|Write): format the file that was just changed with the project's own tools.
# Language-agnostic: finds the nearest project root for the file. Never blocks the agent.
f=$(python3 -c 'import json,sys;print(json.load(sys.stdin).get("tool_input",{}).get("file_path",""))')
[[ -f "$f" ]] || exit 0
up() { local d; d=$(dirname "$f"); while [[ "$d" != "/" ]]; do [[ -e "$d/$1" ]] && { echo "$d"; return; }; d=$(dirname "$d"); done; }
case "$f" in
  *.py)
    root=$(up pyproject.toml); [[ -n "$root" ]] || exit 0
    (cd "$root" && { uv run --quiet ruff check --fix --quiet "$f"; uv run --quiet ruff format --quiet "$f"; } 2>/dev/null) ;;
  *.ts|*.tsx|*.js|*.jsx|*.mjs|*.css|*.json|*.md)
    root=$(up package.json); [[ -n "$root" ]] || exit 0
    (cd "$root" && { [[ -x node_modules/.bin/prettier ]] && node_modules/.bin/prettier --write --log-level silent "$f";
                     [[ "$f" =~ \.(ts|tsx|js|jsx|mjs)$ && -x node_modules/.bin/eslint ]] && node_modules/.bin/eslint --fix "$f"; } >/dev/null 2>&1) ;;
  *.tf|*.tfvars) command -v terraform >/dev/null && terraform fmt "$f" >/dev/null ;;
  *.hcl) command -v terragrunt >/dev/null && terragrunt hcl fmt --file "$f" >/dev/null 2>&1 ;;
  *.go) command -v gofmt >/dev/null && gofmt -w "$f" ;;
esac
exit 0
