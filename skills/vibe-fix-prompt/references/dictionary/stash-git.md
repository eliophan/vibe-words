---
term: "stash"
slug: stash-git
sense: "version control"
fields: [vibe-coding, deploy-ops, frontend-ui, backend-database]
topics: [version-control, git]
level: beginner
short_definition: "A temporary Git record of uncommitted changes that can be applied again later."
example_prompt: "Stash my tracked changes in src/cart.ts as \"cart draft\" and confirm the file is clean before switching branches."
vague_phrases:
  - "set aside my unfinished edits"
  - "clear my changes so I can switch branches"
ai_mistake: "The AI discards local edits when it sees that they block a branch switch."
related: [branch-git, commit-git]
sources:
  - title: "Git reference for git stash"
    url: "https://git-scm.com/docs/git-stash"
    supports: "Storage of local changes for later and default handling of tracked files."
status: reviewed
updated: 2026-12-15
---

## Explanation
A stash puts edits aside and lets you restore them later. Think of putting an unfinished puzzle on a tray so you can use the table for something else. Git saves tracked changes by default and offers options for untracked files.

## Why it exists
An urgent task can interrupt work before the changes are ready to enter history. The next task may need a clean working tree. A stash gives those edits somewhere to go during the interruption.

## Where the name comes from
To stash something is to put it away for later. The Git documentation describes putting local modifications away and retrieving them afterward. The cited documentation does not give a naming history for this usage.

## When prompting AI
Name which edits to save and whether untracked files belong in the stash. Give it a message so that the AI can identify the right stash when you resume.
