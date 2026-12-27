#!/usr/bin/env python3
"""UserPromptSubmit: stop secrets from being pasted into the conversation by accident."""
import json
import re
import sys

prompt = json.load(sys.stdin).get("prompt", "")
PATTERNS = {
    "Anthropic key": r"sk-ant-[A-Za-z0-9_-]{20,}",
    "OpenAI key": r"sk-(proj-)?[A-Za-z0-9]{32,}",
    "GitHub token": r"gh[pousr]_[A-Za-z0-9]{36,}",
    "AWS access key": r"AKIA[0-9A-Z]{16}",
    "private key": r"-----BEGIN [A-Z ]*PRIVATE KEY-----",
    "Azure storage key": r"AccountKey=[A-Za-z0-9+/=]{60,}",
}
for name, pattern in PATTERNS.items():
    if re.search(pattern, prompt):
        print(f"Prompt blocked: it looks like it contains a {name}. Put it in your secret store or "
              ".env (git-ignored) and reference the variable name instead.", file=sys.stderr)
        sys.exit(2)
