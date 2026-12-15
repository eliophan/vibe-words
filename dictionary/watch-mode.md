---
term: "watch mode"
slug: watch-mode
aliases: ["test watch mode", "--watch"]
fields: ["testing-debugging", "frontend-ui"]
topics: ["developer-tools", "automated-testing"]
level: beginner
short_definition: "A test runner mode that stays running and reruns the affected tests every time you save a file."
example_prompt: "Start Vitest in watch mode for src/cart/ and keep it running while you edit total.ts. After each change, tell me which tests reran and which failed. Use `vitest run` for the final one-shot check."
vague_phrases:
  - "rerun the tests when I save"
  - "keep the tests running in the background"
  - "tests that update live as I code"
ai_mistake: "An AI starts the tests in watch mode in a script or CI, where the process never exits and the job hangs."
related: ["hot-reload", "dev-server", "tdd", "ci-cd", "exit-code"]
sources:
  - title: "Vitest: Command Line Interface"
    url: "https://vitest.dev/guide/cli.html"
    supports: "vitest enters watch mode in development and run mode in CI or non-interactive terminals; vitest run performs a single run without watch mode"
status: reviewed
updated: 2026-12-16
---

## Explanation
The test tool stays open and watches your files. When you save one, it reruns the tests that depend on it and shows the results.
It is like a spell-checker that underlines mistakes as you type instead of at the end.

## Why it exists
Running the tests by hand after each edit is slow, so people run them less often and find breakage late.
Watch mode makes feedback quick and small, which suits test-first work. But a process that never exits is wrong for scripts and CI, which need one run and an exit code.

## Where the name comes from
The tool watches the files for changes.
The cited Vitest page documents the mode and says it falls back to a single run in CI; it does not trace the name.

## When prompting AI
Say whether you want watch mode for a live session or `run` for a single check. For scripts and CI ask for the one-shot command so it exits.
Ask the AI to read the output of each rerun and say what changed.
