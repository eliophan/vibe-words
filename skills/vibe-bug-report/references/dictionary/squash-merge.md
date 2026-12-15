---
term: "squash merge"
slug: squash-merge
aliases: ["squash commits", "git squash"]
fields: [vibe-coding, deploy-ops]
topics: [version-control, git]
level: intermediate
short_definition: "Combining all commits from a pull request or feature branch into a single commit when merging into the target branch."
example_prompt: "Squash merge the feature branch into main with one clear commit message summarizing the change, then delete the old branch."
vague_phrases:
  - "combine all my messy branch commits into one when merging"
  - "turn a 10-commit PR into one clean commit on main"
  - "collapse work-in-progress commits at merge time"
ai_mistake: "An AI leaves twenty noisy 'fix typo' commits in main or merges without writing a clean message describing the combined change."
related: [merge-git, pull-request, rebase, commit-git]
sources:
  - title: "GitHub Docs: About pull request merges"
    url: "https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/incorporating-changes-from-a-pull-request/about-pull-request-merges"
    supports: "Squash and merge combines a pull request's work-in-progress commits into a single commit on the default branch for a streamlined Git history."
updated: 2026-12-16
---

## Explanation
A squash merge takes every commit on a feature branch—including half-finished checkpoints and typo fixes—and packs them into one clean commit on the target branch. It is like turning twenty rough draft notes from a sticky pad into one clean paragraph in the final manuscript. The resulting `main` history stays easy to read and simple to revert as a single unit.

## Why it exists
During development it helps to commit small experiments frequently, but keeping dozens of work-in-progress commits on `main` makes `git log` and `git bisect` noisy. Squashing at merge time lets authors commit freely on branches while keeping shared branch history concise.

## Where the name comes from
"Squash" pictures pressing a stack of separate commits down flat into one combined commit before merging.

## When prompting AI
State which merge strategy the repository uses—squash merge, merge commit, or rebase merge—and ask the AI to write a clear combined commit message rather than listing raw "WIP" checkpoints.
