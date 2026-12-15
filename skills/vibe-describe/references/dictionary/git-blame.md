---
term: "git blame"
slug: git-blame
aliases: ["blame"]
fields: [vibe-coding, testing-debugging]
topics: [version-control, git]
level: beginner
short_definition: "A command that annotates each line of a file with the commit and author that last changed it."
example_prompt: "Run git blame on lines 40 to 80 of src/billing.ts and show the commit messages for those lines to find why that check was added."
vague_phrases:
  - "see which commit last changed this line"
  - "find out why this weird line of code exists"
  - "check who edited each line of a file"
ai_mistake: "An AI guesses why a strange guard exists in old code and deletes it, instead of reading the commit that added it."
related: [commit-git, git-diff, git-bisect]
sources:
  - title: "Git reference for git blame"
    url: "https://git-scm.com/docs/git-blame"
    supports: "Annotates each line of a file with the revision and author that last modified it, supports -L line ranges, and follows whole-file renames."
updated: 2026-12-16
---

## Explanation
Running `git blame` on a file prints each line alongside the commit ID, author, and date of the last commit that touched that line. It is like margin notes in a shared contract showing which revision added each sentence so you can read the original explanation. Despite the playful name, its practical use is finding context before changing unfamiliar code.

## Why it exists
Code often contains non-obvious checks or workarounds whose reason is not obvious from reading the current file alone. Tracing a line back to its commit and message shows what bug or constraint prompted it, preventing an agent or developer from accidentally reintroducing an old bug.

## Where the name comes from
The name plays on looking up who wrote a line of code, treating the commit log as an audit trail.

## When prompting AI
Ask the AI to run `git blame -L <start>,<end> <file>` and inspect the matching commit message with `git show` before rewriting or removing defensive code you do not understand.
