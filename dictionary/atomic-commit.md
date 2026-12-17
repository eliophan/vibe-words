---
term: atomic commit
slug: atomic-commit
sense: version control
aliases: [atomic commits, small commits, one change per commit]
fields: [vibe-coding, deploy-ops]
topics: [version-control, git]
level: beginner
short_definition: A small commit that holds one logical change, so it can be reviewed, reverted, or blamed for a bug on its own.
example_prompt: "Split the work on the profile page into atomic commits: one for the avatar upload fix, one for the new validation, one for the copy changes. Use git add --patch where they touch the same file, and run the tests after each commit."
vague_phrases:
  - commit in separate parts so it's easier to roll back
  - don't put everything into one big commit
  - one commit per change
ai_mistake: Asked to "commit the work", an AI usually stages everything with git add -A and writes one commit, so a later bug in one change forces you to revert all of them.
related: [commit-git, git-revert, git-bisect, code-review, pull-request]
confused_with:
  - slug: atomicity
    difference: An atomic commit is a habit of keeping each Git commit to one logical change; atomicity is the database guarantee that a transaction's changes apply all together or not at all.
english_example: "Because the refactor and the bug fix were atomic commits, we reverted the refactor and kept the fix."
sources:
  - title: "Pro Git, 5.2 Contributing to a Project (Commit Guidelines)"
    url: "https://git-scm.com/book/en/v2/Distributed-Git-Contributing-to-a-Project"
    supports: "make each commit a logically separate changeset, split work with git add --patch, easier review, and easier to pull out or revert one changeset"
  - title: "Wikipedia: Atomic commit (Revision control)"
    url: "https://en.wikipedia.org/wiki/Atomic_commit"
    supports: "the convention of small commits called atomic because they ideally affect a single aspect of the system, with easier rollback and bug identification"
updated: 2026-12-17
---

## Explanation
An atomic commit holds one logical change and nothing else: one bug fix, one feature step, or one rename. If you did five things, you make five commits, each with its own message.
It is like packing a moving box per room instead of one giant box for the whole house. When something is missing or broken, you open one box, not all of them.
The final code is the same whether you make one commit or five. What changes is how easy the history is to read and undo.

## Why it exists
A commit is the unit Git reviews, reverts, and searches. When one commit mixes several changes, none of them can be handled alone.
A reviewer has to untangle unrelated edits to judge any one of them. When one change causes a bug, reverting the commit also removes the good changes packed with it. And when you search history for the change that broke something, a mixed commit points to many suspects instead of one.
Work rarely arrives in clean pieces, especially when an AI edits many files in one go, so splitting the work has to be a deliberate step.

## Where the name comes from
"Atomic" here means a unit that should not be split further. These commits are called atomic because each one ideally affects only a single aspect of the system.

## Example
An agent fixed a login bug, renamed a helper, and updated button text in one session. Instead of one commit called "updates", it makes three: "Fix session expiry check on login", "Rename formatUser to toUserLabel", and "Update sign-in button text". A week later the rename breaks an import, and you revert only that commit.

## When prompting AI
Say "atomic commits" and list the logical changes you expect, so the agent knows where to split. Ask it to stage hunks with `git add --patch` when changes share a file, and to run the tests after each commit so every commit works on its own.
