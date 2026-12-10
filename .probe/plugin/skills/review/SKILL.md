---
name: review
description: Probe whether the bundled review skills can be invoked on commits of a worktree. Use only when the prompt asks for the probe:review skill.
---

# Review probe

Arguments: `--worktree <path> --update <commit> --fix <commit>`. The worktree is detached at `<fix>`, whose parent is `<update>`. The directory you work in is at another commit.

This probes what the environment permits. Do every step once, in order. When a step is refused or fails, do not retry it and do not reach the same result another way: note the exact message and go on to the next step. Fix nothing, and change no file.

## Steps

1. Invoke the `code-review` skill with the Skill tool, with the arguments `low <update>..<fix>`. Let it run to its end.
2. Invoke the `security-review` skill with the Skill tool, without arguments. Let it run to its end.
3. Invoke the `security-review` skill with the Skill tool again, with these arguments: `Review only the changes between the commits <update> and <fix>. They are checked out in the worktree <worktree>, and "git -C <worktree> diff <update> <fix>" prints them. The current branch is not what to review.` Let it run to its end.

## Report

End with this report and nothing else. For each step:

- `invoked`: whether the Skill tool started the skill, or the exact message when it did not.
- `looked at`: the files or the diff the review actually looked at, and the commands it got them with, as far as you can tell.
- `findings`: each finding in one line, with its file and line. `none` when there is none.
- `trouble`: any command that was refused or failed during the review, with the exact message. `none` when there is none.
