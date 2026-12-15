---
term: "branch"
slug: branch-git
sense: "version control"
fields: [vibe-coding, deploy-ops, frontend-ui, backend-database]
topics: [version-control, git]
level: beginner
short_definition: "A named reference that follows the latest commit on one line of development."
example_prompt: "Create a branch named fix/cart-total from main for the change in src/cart.ts."
vague_phrases:
  - "give this work its own track"
  - "keep this work separate from main"
ai_mistake: "The AI copies the files into a new folder and keeps committing on main instead of creating a branch."
related: [commit-git, pull-request, merge-git]
sources:
  - title: "Pro Git on branches"
    url: "https://git-scm.com/book/en/v2/Git-Branching-Branches-in-a-Nutshell"
    supports: "A branch as a moving reference and the shape of diverging lines of history."
status: reviewed
updated: 2026-12-15
---

## Explanation
A branch is a name that points to a commit. When you commit on that branch, the name moves to the new tip. It is like a bookmark that follows the latest page in one edition of a story.

## Why it exists
Several changes may start from the same version and finish at different times. If they all have to share one line of history from the start, unfinished work can hold up completed work. Branches give each effort a place to progress before integration.

## Where the name comes from
Branches of a tree share a trunk and then grow apart. Git history has a similar shape when several lines of commits grow from a shared commit. The cited documentation does not give a naming history for this usage.

## When prompting AI
Give the AI the base branch and the new branch name. Specify which work belongs on it and which branch will eventually receive the change.
