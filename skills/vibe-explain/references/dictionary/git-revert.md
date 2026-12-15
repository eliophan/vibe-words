---
term: git revert
slug: git-revert
aliases: [revert commit, revert a commit]
fields: [vibe-coding, deploy-ops]
topics: [git, recovery]
level: beginner
short_definition: A Git command that records a new commit to reverse the changes from an earlier commit.
example_prompt: "Show the diff for the commit that changed the draft form and confirm the working tree is clean. Propose a git revert for that commit. Wait for approval before creating the new commit."
vague_phrases:
  - "undo that commit without deleting history"
  - "put back the old behavior but keep the commit history"
  - "revert to the old version"
ai_mistake: The agent resets the branch or discards current edits when the user wanted a history-preserving undo of one committed change.
related: [commit-git, git-diff, checkpoint, rollback-deploy]
confused_with:
  - slug: git-reset
    difference: Git revert adds a new commit that reverses an earlier change while keeping history intact; git reset moves the branch pointer to another commit and can rewrite history or discard local edits.
sources:
  - title: "Git manual: git-revert"
    url: https://git-scm.com/docs/git-revert
    supports: "The command applies the reverse of earlier commits and normally records new commits. It expects a clean working tree."
updated: 2026-12-16
---

## Explanation

Git revert adds an undo in the history. Think of a refund that appears as a new line on a receipt while the purchase remains visible.

## Why it exists

Other people may already have copies of a commit. Adding a new change to undo it lets them keep a common history while restoring the intended behavior.

## Where the name comes from

In everyday English, revert means to return to an earlier state.

## When prompting AI

Name the commit and ask the agent to inspect its changes first. If the change exists only as uncommitted edits, ask to review those edits and identify which ones to undo before any file changes.
