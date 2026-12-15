---
term: "pre-commit hook"
slug: pre-commit-hook
aliases: ["git hook", "git hooks"]
fields: [vibe-coding, testing-debugging, deploy-ops]
topics: [version-control, git, static-checks]
level: intermediate
short_definition: "A script Git runs automatically before creating a commit, blocking the commit if checks such as formatting or linting fail."
example_prompt: "Configure a pre-commit hook that runs the formatter and typecheck on staged files, and fix any failures instead of passing --no-verify."
vague_phrases:
  - "run lint and tests automatically whenever I commit"
  - "block commits that fail formatting or type checks"
  - "add an automatic check before git commit finishes"
ai_mistake: "An AI passes git commit --no-verify to skip a failing pre-commit hook instead of fixing the underlying lint or test error."
related: [commit-git, lint-check, formatter, ci-cd]
sources:
  - title: "Git reference for githooks"
    url: "https://git-scm.com/docs/githooks"
    supports: "Hooks are executable scripts in Git's hooks directory triggered at lifecycle points; pre-commit runs before creating a commit, aborts if it exits non-zero, and can be bypassed with --no-verify."
updated: 2026-12-16
---

## Explanation
A pre-commit hook is a script configured in your repository that Git executes automatically right after you run `git commit` and before the commit is recorded. If the script exits with an error—for instance because formatting, linting, or a quick unit test failed—the commit is aborted until the problem is fixed. Think of a spellcheck gate that refuses to print a letter until typos are resolved.

## Why it exists
Waiting for CI after pushing takes minutes and creates noisy "fix lint" commits when trivial formatting or type mistakes slip in. Running fast checks automatically right before commit catches simple errors while the files are still open on your machine.

## Where the name comes from
In programming, a "hook" is an extension point where custom code runs when an event happens; "pre-commit" means it fires right before Git records a commit.

## When prompting AI
Tell the agent never to pass `--no-verify` unless you explicitly ask, and instruct it to fix whatever check the pre-commit hook failed on and re-run `git commit`.
