---
term: "git bisect"
slug: git-bisect
aliases: ["bisect", "bisecting"]
fields: ["testing-debugging", "dev-slang"]
topics: ["debugging-techniques", "version-control"]
level: intermediate
short_definition: "A Git command that does a binary search through commit history to find the commit that introduced a bug."
example_prompt: "Use git bisect between v2.3.0 (good) and HEAD (bad) to find the commit that broke `npm test -- invoice.test.ts`. Automate it with git bisect run, then show me the guilty commit and its diff."
vague_phrases:
  - "find which commit broke it"
  - "it worked last week, what changed"
  - "when did this bug start"
ai_mistake: "An AI reads recent commits by eye and guesses which one broke things, instead of running a search that proves it."
related: ["regression-test", "root-cause", "reproduce", "commit-git", "git-diff"]
english_example: "We bisected 200 commits down to one in about eight steps."
sources:
  - title: "Git documentation: git-bisect"
    url: "https://git-scm.com/docs/git-bisect"
    supports: "uses binary search to find the commit that introduced a bug; you mark a known bad and a known good commit"
status: reviewed
updated: 2026-12-16
---

## Explanation
You tell Git one commit where the bug exists and one older commit where it did not. Git checks out a commit halfway between and asks whether it is good or bad. It repeats until it names the first bad commit.
It is like finding a page in a book by opening the middle each time instead of reading from page one.

## Why it exists
A bug often shows up long after the change that caused it. Reading every commit between a good and a bad state is slow and easy to get wrong.
The history is ordered, so a binary search finds the first bad commit in a number of steps that grows slowly with the number of commits.
This only works if you have a check that says good or bad the same way each time.

## Where the name comes from
"Bisect" means to cut into two parts. The command cuts the range of commits in half at every step.
The cited documentation describes the binary search but does not say who chose the name.

## Example
```bash
git bisect start
git bisect bad HEAD
git bisect good v2.3.0
git bisect run npm test -- invoice.test.ts
git bisect reset
```

## When prompting AI
Give the AI a good commit or tag, a bad one, and a command that exits 0 when good and non-zero when bad. Ask it to use `git bisect run` so no human has to answer each step.
If the check is flaky, fix that first, because one wrong answer sends the search the wrong way. Ask for the first bad commit and its diff as evidence.
