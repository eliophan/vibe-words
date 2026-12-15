---
term: "worktree"
slug: git-worktree
aliases: [git worktree]
fields: [vibe-coding, deploy-ops]
topics: [coding-workflow, git]
related: [branch-git, commit-git]
level: beginner
short_definition: "An additional checkout of a Git repository that keeps its working files separate."
example_prompt: "Use a separate worktree for the parser experiment so my current checkout stays available."
vague_phrases: ["give the experiment a separate checkout","keep this branch open while testing another"]
ai_mistake: "The agent switches branches in the active checkout and interrupts the user's work."
sources:
  - title: "Git, git worktree"
    url: "https://git-scm.com/docs/git-worktree"
    supports: "A repository can have multiple working trees, each with its own checked-out files."
status: reviewed
updated: 2026-12-15
---

## Explanation

An additional checkout of a Git repository that keeps its working files separate. A worktree is like a second desk with its own copy of the project files.

## Why it exists

Two tasks can need different revisions and uncommitted edits at the same time. Separate checkouts keep their files apart.

## Where the name comes from

Work refers to the editable checkout. Tree refers to the hierarchy of files. The source does not document the history of the term.

## When prompting AI

Name the base branch or commit. Specify which existing checkout must stay available.
