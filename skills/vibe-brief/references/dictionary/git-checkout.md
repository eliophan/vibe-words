---
term: "git checkout"
slug: git-checkout
aliases: ["checkout", "git switch", "switch branch"]
fields: [vibe-coding, deploy-ops]
topics: [version-control, git]
level: beginner
short_definition: "Switching your working tree to another branch or restoring files from a specific commit in Git."
example_prompt: "Create and switch to a new branch fix/timeout with git checkout -b, leaving my unrelated work untouched."
vague_phrases:
  - "move to another branch"
  - "switch my working folder to main"
  - "restore one file from another commit"
ai_mistake: "An AI runs git checkout -- <file> to wipe out your local edits without asking, or switches branches while uncommitted edits conflict."
related: [branch-git, detached-head, stash-git, git-worktree]
sources:
  - title: "Git reference for git checkout"
    url: "https://git-scm.com/docs/git-checkout"
    supports: "Two main modes: switching branches (updating HEAD and working tree) and restoring a different version of specific files."
  - title: "Git reference for git switch"
    url: "https://git-scm.com/docs/git-switch"
    supports: "Dedicated command focused solely on switching branches."
updated: 2026-12-16
---

## Explanation
Running `git checkout` lets you either jump your workspace onto another branch or pull an earlier version of a specific file out of history. Newer versions of Git also offer `git switch` as a safer, dedicated command just for changing branches. Think of switching to another bookmark in a binder so the pages on your desk reflect that draft instead.

## Why it exists
Developers move constantly between feature branches, code reviews, and `main`, and sometimes need to restore a single deleted or broken file from a commit. Because `git checkout` traditionally handled both branch switching and file overwriting, knowing the difference prevents accidentally discarding local edits.

## Where the name comes from
"Checkout" comes from earlier version-control systems, like checking a book or file out of a library so you have an active working copy on your desk.

## When prompting AI
State clearly whether you want to switch branches (`git switch` or `git checkout <branch>`) or restore a file (`git restore`), and tell the AI to check `git status` first so uncommitted work is never overwritten.
