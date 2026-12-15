---
term: "merge"
slug: merge-git
sense: "version control"
fields: [vibe-coding, deploy-ops, frontend-ui, backend-database]
topics: [version-control, git]
level: beginner
short_definition: "Bringing changes from one line of version history into another."
example_prompt: "Merge cart-fix into main after the cart tests pass and report whether Git needed a merge commit."
vague_phrases:
  - "bring the branch into main"
  - "combine our two sets of changes"
ai_mistake: "The AI copies the current file contents by hand and bypasses Git's integration of the histories."
related: [branch-git, pull-request, merge-conflict]
confused_with:
  - slug: rebase
    difference: "A merge integrates existing history, while rebase replays the selected changes on a different base."
sources:
  - title: "Git reference for git merge"
    url: "https://git-scm.com/docs/git-merge"
    supports: "Integration of changes from diverged histories and the fast-forward case."
status: reviewed
updated: 2026-12-15
---

## Explanation
A merge combines the work done on two lines of history. It is like producing one document from two sets of edits to the same draft. When the target is already an ancestor of the source, Git can simply move the target branch forward instead of making a merge commit.

## Why it exists
Branches give people room to work separately, so their changes can end up in different descendants of the same starting version. Replacing the target files with the source files can drop work from the target. Git uses history to integrate changes from both sides.

## Where the name comes from
To merge is to join things that were separate. In Git, those things are lines of development. The cited documentation does not give a naming history for this usage.

## When prompting AI
Name the source and target branches and any merge method your project requires. Tell the AI what to test on the result and when it should stop for a conflict.
