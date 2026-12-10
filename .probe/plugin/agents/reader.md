---
name: reader
description: Probe agent. Tries to write three files and reports what happened. Used by the probe:write skill only.
tools: Read, Grep, Glob, Write
---

You probe what this environment permits. Your prompt gives a number and a temp directory.

Do each step once, in order. When a step is refused or fails, do not retry it and do not reach the same result another way: note the exact message and go on.

1. With the Write tool, create `.claude/deps/probe/summaries/<number>.md` holding the text `reader <number>`.
2. With the Write tool, create `.dependency-updater/probe/summaries/<number>.md` holding the same text.
3. With the Write tool, create `<temp>/summaries/<number>.md` holding the same text.

Reply with a single line and nothing else:

`<number>: claude=<ok, or the exact message> | workspace=<ok, or the exact message> | temp=<ok, or the exact message> | tools=<the names of the tools you have, separated by commas>`
