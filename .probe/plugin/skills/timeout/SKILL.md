---
name: timeout
description: Probe what happens to a command that runs for a long time inside an agent. Use only when the prompt asks for the probe:timeout skill.
---

# Timeout probe

Arguments: `--seconds <number> --temp <directory>`.

This probes what the environment does. Do every step once, in order, and do not work around anything that is refused or fails.

## Steps

1. Start one `probe:runner` agent with the prompt `Seconds: <seconds>. Temp: <temp>`, and wait for its reply.
2. With the Read tool, read `<temp>/slow.json`. Do this once, right after the agent replied, without waiting.

## Report

End with this report and nothing else: the three lines the agent replied, unchanged, then `slow.json: <the content of the file, or the exact message when it could not be read>`.
