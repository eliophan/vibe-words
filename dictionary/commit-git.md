---
term: "commit"
slug: commit-git
sense: "version control"
fields: [vibe-coding, deploy-ops, frontend-ui, backend-database]
topics: [version-control, git]
level: beginner
short_definition: "A record in version history that captures a project snapshot, its parent history, and a message."
example_prompt: "Create one commit for the fix in src/cart.ts and test/cart.test.ts after the cart tests pass."
vague_phrases:
  - "save this change"
  - "put this in the project history"
ai_mistake: "The AI saves both files and reports the fix as recorded in Git, although the working tree still contains all the changes."
related: [branch-git, stash-git, cherry-pick, rebase]
sources:
  - title: "Git reference for git commit"
    url: "https://git-scm.com/docs/git-commit"
    supports: "A new commit holds the index contents and a log message and becomes a direct child of HEAD."
  - title: "Pro Git on branches"
    url: "https://git-scm.com/book/en/v2/Git-Branching-Branches-in-a-Nutshell"
    supports: "A commit stores a pointer to a snapshot of the staged content, the author, the message, and its parent commits."
status: reviewed
updated: 2026-12-15
---

## Explanation
A Git commit stores a snapshot of the staged content. It is like filing a dated copy of a document with a note explaining the revision. You can return to the snapshot later to see what the project contained.

## Why it exists
Working files change each time someone saves them. The files alone lose earlier states and the reasons behind them. A commit records a selected state so the team can compare it with earlier work and refer to it by ID.

## Where the name comes from
To commit something to a record is to put it on record. The Git command does that for the staged state of a project. The cited documentation does not give a naming history for this usage.

## When prompting AI
Name the files to stage, the checks to run, and the scope of the message. Give the AI a clear boundary around any unrelated edits.
