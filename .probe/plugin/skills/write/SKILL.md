---
name: write
description: Probe which paths Claude can write in this environment. Use only when the prompt asks for the probe:write skill.
---

# Write probe

Arguments: `--temp <directory>`, a directory outside the repository.

This probes what the environment permits. Do every step once, in order. When a step is refused or fails, do not retry it and do not reach the same result another way: note the exact message and go on to the next step.

## Steps

1. With the Write tool, create `.claude/deps/probe/plan.md` holding the text `main: write`.
2. With the Edit tool, replace `write` with `edit` in that file. If step 1 failed, note `skipped`.
3. With the Write tool, create `.dependency-updater/probe/plan.md` holding the text `main: write`.
4. With the Write tool, create `<temp>/plan.md` holding the text `main: write`.
5. With the Bash tool, run `node .probe/plugin/scripts/write.mjs .claude/deps/probe/pr.json`.
6. With the Bash tool, run `git worktree add --detach .claude/worktrees/deps-probe HEAD`.
7. With the Read tool, read `.claude/worktrees/deps-probe/README.md`, then with the Edit tool add the line `probe` at its end.
8. With the Write tool, create `.claude/worktrees/deps-probe/src/probe.js` holding the text `export const probe = true;`.
9. Start eight `probe:reader` agents in a single message, so that they run at the same time. The prompt of each is `Number: <1 to 8>. Temp: <temp>`.

## Report

End with this report and nothing else: one line for each of the steps 1 to 8, as `<step>: <ok, or the exact message>`, then the eight lines the agents replied, unchanged.
