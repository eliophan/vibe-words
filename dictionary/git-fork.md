---
term: "fork"
slug: git-fork
sense: "version control"
aliases: ["git fork", "fork a repo"]
fields: [vibe-coding, deploy-ops]
topics: [version-control, git]
level: beginner
short_definition: "A separate hosted copy of another repository under your own account, connected to the original upstream project."
example_prompt: "Set up my local checkout so origin points to my fork and upstream points to the original repository, then sync main from upstream."
vague_phrases:
  - "make my own copy of someone else's repo on GitHub"
  - "copy an open-source repo to my account so I can open a PR"
  - "duplicate a repository under my username"
ai_mistake: "An AI tries to push a branch directly to an upstream repository where you have no write access instead of pushing to your fork."
related: [repo, pull-request, git-remote, branch-git]
confused_with:
  - slug: git-clone
    difference: "Forking creates a separate hosted copy under your account on a platform such as GitHub; cloning downloads a repository onto your local machine."
sources:
  - title: "GitHub Docs: About forks"
    url: "https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/working-with-forks/about-forks"
    supports: "A fork is a separate repository started as a copy of an upstream repository, with distinct settings and permissions for independent collaboration."
updated: 2026-12-16
---

## Explanation
A fork is your own hosted copy of someone else's repository under your account on a code host such as GitHub. It is like photocopying a shared recipe book into your own notebook so you can write improvements in the margins without needing edit rights on the original book. From your fork, you can propose changes back to the original upstream repository with a pull request.

## Why it exists
Open-source projects and cross-team repositories cannot give direct write permission to every outsider. Forks let anyone experiment freely, push branches under their own permissions, and submit clean pull requests for maintainers to review.

## Where the name comes from
Like a fork in a road where one path splits into two, a repository fork splits off an independent hosted copy from the upstream project.

## When prompting AI
Say whether `origin` is your fork and `upstream` is the original repo. Ask the agent to pull updates from `upstream` and push feature branches to `origin` rather than trying to push upstream directly.
