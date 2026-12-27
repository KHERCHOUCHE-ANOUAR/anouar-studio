@AGENTS.md

## Claude Code specifics
- Hooks in `.claude/settings.json` (from the agentic-engineering-playbook) block risky commands and
  secret files, auto-format edited files, and run the quality gate in `.claude/quality-gate`
  (`pnpm lint && pnpm test --run`) before you stop. If the gate fails, fix the cause — do not bypass it.
- Skills: `add-product` (product wall), `change-scoping-rules` (catalogue / rules / pricing, eval-driven).
- Subagent: `code-reviewer` for a fresh-eyes review of a diff.
