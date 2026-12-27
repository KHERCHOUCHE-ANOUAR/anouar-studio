#!/usr/bin/env python3
"""PreToolUse(Bash): block commands an agent should never run unattended. Exit 2 = blocked."""
import json
import re
import sys

cmd = json.load(sys.stdin).get("tool_input", {}).get("command", "")

RULES = [
    (r"(?=.*\b(terraform|terragrunt)\b)(?=.*\bapply\b)(?=.*\bprod)", "prod applies go through CI + approval"),
    (r"\b(terraform|terragrunt)\b.*\bdestroy\b", "destroy must be run by a human"),
    (r"git\s+push\b.*(--force|-f\b)(?!-with-lease)", "no force-push; use --force-with-lease on your own branch"),
    (r"git\s+push\b.*\b(main|master)\b", "push to main via pull request"),
    (r"\bkubectl\b.*\bdelete\b.*\b(ns|namespace)\b", "deleting namespaces is a human decision"),
    (r"\brm\s+-rf\s+(/|~|\$HOME)(\s|$)", "refusing to delete a root/home directory"),
    (r"(cat|less|head|tail)\s+[^|;]*\.env(\s|$)", "do not print secret files into the transcript"),
]
for pattern, reason in RULES:
    if re.search(pattern, cmd):
        print(f"Blocked by .claude/hooks/guard-bash.py: {reason}.", file=sys.stderr)
        sys.exit(2)
