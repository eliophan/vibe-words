---
term: "rebase"
slug: rebase
fields: [vibe-coding, deploy-ops, frontend-ui, backend-database]
topics: [version-control, git]
level: intermediate
short_definition: "Replaying a line of commits on top of a different starting commit."
example_prompt: "Rebase my local cart-fix branch onto main and run the cart tests after resolving any conflicts."
vague_phrases:
  - "move my work on top of the latest main"
  - "replay my changes on the current version"
ai_mistake: "The AI creates a merge commit when the team expects the work to appear as a straight line atop main."
related: [branch-git, merge-conflict]
confused_with:
  - slug: merge-git
    difference: "Rebase replays changes on a new base, while a merge combines branches without rewriting their existing commits."
sources:
  - title: "Git reference for git rebase"
    url: "https://git-scm.com/docs/git-rebase"
    supports: "Reapplication of commits on a new base tip."
status: reviewed
updated: 2026-12-15
---

## Explanation
A rebase takes the changes in a series of commits and applies them in order on a new starting point. It is like copying handwritten margin edits from one edition onto the latest edition of a book. Replayed Git commits have new IDs when their history changes.

## Why it exists
The base branch can gain changes while a developer works on a separate branch. The original commits still describe changes relative to their old starting point. Rebase lets the developer test and present the work as a sequence built on the newer state.

## Where the name comes from
The base is the starting point of the series. To rebase is to give that series a new base. The cited documentation does not give a naming history for this usage.

## When prompting AI
Name the branch to replay and the target base. Say whether anyone else already uses the branch and ask the AI to surface conflicts it cannot resolve from the available context.
