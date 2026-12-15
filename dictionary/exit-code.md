---
term: "exit code"
slug: exit-code
aliases: ["exit status", "return code"]
fields: ["testing-debugging", "deploy-ops"]
topics: ["command-line", "ci"]
level: beginner
short_definition: "A number a finished command hands back to whatever started it; 0 conventionally means success and any other number means failure."
example_prompt: "Make `npm run check` fail with a non-zero exit code when lint or tests fail, and show me `echo $?` after one passing and one failing run."
vague_phrases:
  - "CI says failed but the output looks fine"
  - "how does the pipeline know the script failed"
  - "the script printed an error but the build is green"
ai_mistake: "An AI wraps a command in a script that prints the error but still exits 0, so CI reports success on a broken build."
related: ["ci-cd", "silent-failure", "lint-check", "error-message", "verify-empirically"]
sources:
  - title: "Wikipedia: Exit status"
    url: "https://en.wikipedia.org/wiki/Exit_status"
    supports: "integer number made available to the parent of a terminated process; also called exit code or exit value"
status: reviewed
updated: 2026-12-16
---

## Explanation
When a command ends, it gives one small number to the program that started it. By convention, 0 means it worked and a non-zero number means it failed.
It is like a thumbs up or down at the end of a task, with no words attached.

## Why it exists
Scripts, CI and other tools cannot read the screen. They need a signal that is the same on every machine and every language.
A single number is that signal. If a script prints an error but returns 0, the machine around it believes everything is fine.

## Where the name comes from
The code is the status given at exit, the end of the process. "Exit status" is the longer name and "return code" is another.
The cited page lists those names but does not give a coiner or a date.

## Example
```bash
npm test
echo $?   # 0 if all tests passed, non-zero if any failed
```

## When prompting AI
Ask the AI to check the exit code of every command it runs, and not only the printed text. Ask scripts you write to exit non-zero on failure.
When CI is green but the output shows errors, say "check the exit code".
