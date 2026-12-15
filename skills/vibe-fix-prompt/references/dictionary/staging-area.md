---
term: "staging area"
slug: staging-area
aliases: ["git add", "git index", "stage changes"]
fields: [vibe-coding, deploy-ops]
topics: [version-control, git]
level: beginner
short_definition: "The intermediate index in Git where you place selected file changes with git add before recording them in the next commit."
example_prompt: "Add only src/auth.ts and test/auth.test.ts to the staging area, verify with git diff --staged, and leave my scratch edits unstaged."
vague_phrases:
  - "pick which edited files go into the next commit"
  - "prepare files before committing"
  - "mark these changes ready to commit"
ai_mistake: "An AI runs git add -A blindly and sweeps unrelated edits, debug logs, or untracked scratch files into the commit."
related: [commit-git, git-diff, stash-git, git-reset]
sources:
  - title: "Git reference for git add"
    url: "https://git-scm.com/docs/git-add"
    supports: "Adds file contents to the index (staging area), which prepares the exact contents included in the next git commit."
updated: 2026-12-16
---

## Explanation
The staging area (also called the Git index) is a holding tray between your edited files on disk and your next commit in history. You load selected file changes into the tray with `git add`, inspect them with `git diff --staged`, and then record them permanently with `git commit`. It is like arranging only the finished items on a packing table before sealing the shipping box, while keeping half-done items off to the side.

## Why it exists
During real work you often fix two separate bugs or keep temporary debug prints in the same working folder. Committing everything at once mixes unrelated changes together and makes reviews and reverts painful. Staging lets you craft small, clean, focused commits without losing other edits in your working tree.

## Where the name comes from
Like a physical staging area where items are gathered and inspected right before shipping, Git gathers the exact snapshot you want to commit next.

## When prompting AI
Name the exact files to stage instead of allowing `git add -A` or `git add .`, and ask the AI to inspect `git diff --staged` before running `git commit`.
