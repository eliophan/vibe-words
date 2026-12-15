---
term: "git push"
slug: git-push
aliases: ["push", "push commits"]
fields: [vibe-coding, deploy-ops, frontend-ui, backend-database]
topics: [version-control, git]
level: beginner
short_definition: "A command that uploads your local commits and updates branches or tags on a remote repository."
example_prompt: "Run the test suite, then run git push to send my feature branch to origin without forcing."
vague_phrases:
  - "upload my commits to GitHub"
  - "send my local branch to the remote repo"
  - "publish the changes I committed"
ai_mistake: "An AI commits changes locally and forgets to push them, or reaches for --force when the remote is ahead instead of pulling first."
related: [git-pull, git-remote, commit-git, force-push, pull-request]
sources:
  - title: "Git reference for git push"
    url: "https://git-scm.com/docs/git-push"
    supports: "Updates remote branches, tags, or other refs from the local repository and transfers any objects not yet present on the remote."
updated: 2026-12-16
---

## Explanation
Running `git push` sends commits you recorded locally to a remote repository (such as `origin` on GitHub) and moves the matching branch or tag there forward. It is like dropping your finished chapters into the publisher's mailbox after revising them on your own desk. Only the objects missing from the remote are uploaded.

## Why it exists
Local commits stay private on your own disk until you share them. Without pushing, teammates cannot review your work in a pull request, CI cannot check it, and a laptop failure could lose your commits. Pushing keeps remote collaboration and backups up to date.

## Where the name comes from
"Push" describes sending your local history outward to a remote repository, paired with "pull" for bringing remote changes back.

## When prompting AI
Name the remote and branch (for example `origin main` or a feature branch) and tell the agent never to push to the default branch or use force flags unless you explicitly ask. Always run local checks before pushing.
