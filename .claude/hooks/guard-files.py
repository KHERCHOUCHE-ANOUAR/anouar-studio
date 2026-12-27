#!/usr/bin/env python3
"""PreToolUse(Edit|Write): protect secrets, state and lockfiles."""
import json
import re
import sys

path = json.load(sys.stdin).get("tool_input", {}).get("file_path", "")
PROTECTED = [
    (r"(^|/)\.env(\.(?!example)[^/]*)?$", "secrets live in the platform, not in files"),
    (r"\.tfstate(\.backup)?$", "Terraform state is managed by Terraform only"),
    (r"(^|/)(uv\.lock|pnpm-lock\.yaml)$", "change dependencies with `uv add` / `pnpm add`"),
]
for pattern, reason in PROTECTED:
    if re.search(pattern, path):
        print(f"Blocked edit of {path}: {reason}.", file=sys.stderr)
        sys.exit(2)
