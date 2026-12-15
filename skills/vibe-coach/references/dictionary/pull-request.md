---
term: "pull request"
slug: pull-request
aliases: ["PR"]
fields: [vibe-coding, deploy-ops, frontend-ui, backend-database]
topics: [version-control, collaboration]
level: beginner
short_definition: "A proposal to merge changes into a target branch, with a place to discuss and review them."
example_prompt: "Draft a pull request from cart-fix into main with the bug, the fix, and the exact cart test results."
vague_phrases:
  - "ask to bring this change into main"
  - "prepare this branch for someone to look at"
ai_mistake: "The AI writes a release note and leaves out the source branch and validation evidence a reviewer needs."
related: [branch-git, code-review, merge-git]
sources:
  - title: "GitHub on pull requests"
    url: "https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests"
    supports: "Proposal and discussion of changes between branches"
  - title: "Git reference for git request-pull"
    url: "https://git-scm.com/docs/git-request-pull"
    supports: "Git command language of requesting an upstream project to pull changes."
status: reviewed
updated: 2026-12-15
---

## Explanation
A pull request shows the proposed change before it enters the target branch. It is like sending a marked-up draft to an editor for feedback and approval. Hosting platforms can also show test results and review conversations there.

## Why it exists
A maintainer can rarely infer the intent and validation of a change from file contents alone. The candidate change, the explanation, and the review need a shared place. A pull request ties that discussion to the actual branch comparison.

## Where the name comes from
The name describes asking a project's maintainers to pull your changes into their branch. Git's request-pull command uses the same wording: it generates a request asking the upstream project to pull changes. The cited sources do not say who first named hosted pull requests.

## When prompting AI
Give the AI the base and source branches, the problem the change solves, and the checks you actually ran. Specify whether it should draft the text or open the request.
