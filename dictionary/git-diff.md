---
term: "diff"
slug: git-diff
aliases: [git diff]
fields: [vibe-coding, deploy-ops]
topics: [coding-workflow, git]
related: [commit-git, git-revert]
level: beginner
short_definition: "A comparison that shows the lines added, removed, or changed between two versions."
example_prompt: "Show the diff for the checkout change. Point out behavior changes and where the test covers them."
vague_phrases: ["show exactly what changed","compare this with the original"]
ai_mistake: "The AI summarizes intent without exposing an unrelated change in the patch."
sources:
  - title: "Git, git diff"
    url: "https://git-scm.com/docs/git-diff"
    supports: "Showing changes between the working tree, index, and commits."
status: reviewed
updated: 2026-12-15
---

## Explanation

A comparison that shows the lines added, removed, or changed between two versions. A diff is like comparing two copies of a contract with edits marked in the margins.

## Why it exists

A summary can omit edits that matter. Seeing the individual changes gives a reviewer evidence to inspect.

## Where the name comes from

Diff shortens difference, the change between two versions. The source does not document the history of the term.

## When prompting AI

Name the versions or staging state to compare. Ask the agent to explain suspicious changes in the actual diff.
