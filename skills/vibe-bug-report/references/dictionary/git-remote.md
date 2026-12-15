---
term: "remote"
slug: git-remote
sense: "version control"
aliases: ["git remote", "origin", "upstream"]
fields: [vibe-coding, deploy-ops]
topics: [version-control, git]
level: beginner
short_definition: "A named reference in Git pointing to another hosted or networked copy of the repository that you fetch from or push to."
example_prompt: "Check git remote -v and update origin to the new SSH repository URL without changing local branches."
vague_phrases:
  - "the GitHub copy of the repo"
  - "where git push sends my code"
  - "add another repo link like upstream"
ai_mistake: "An AI assumes origin is always the upstream repository or tries to push to a remote name that is not configured."
related: [git-clone, git-fetch, git-pull, git-push, repo]
sources:
  - title: "Git reference for git remote"
    url: "https://git-scm.com/docs/git-remote"
    supports: "Manages the set of tracked remote repositories."
  - title: "Pro Git: Working with Remotes"
    url: "https://git-scm.com/book/en/v2/Git-Basics-Working-with-Remotes"
    supports: "Defines remote repositories as copies of a project hosted on a network or the internet that you push to and pull from."
updated: 2026-12-16
---

## Explanation
A remote in Git is a short nickname—most commonly `origin` or `upstream`—stored in your repo config for the address of another copy of the project on a server or network. It is like saving a friend's full street address under a single contact name in your phone so you do not have to retype it every time. You can track several remotes at once, each with read or write access.

## Why it exists
Distributed repositories live on multiple machines and hosting services. Typing long HTTPS or SSH URLs on every fetch or push is error-prone, and teams working with forks need to separate their personal copy (`origin`) from the shared project (`upstream`). Named remotes keep sync commands short and unambiguous.

## Where the name comes from
"Remote" describes a repository located outside your local working folder—typically hosted on another machine or across a network.

## When prompting AI
Ask the AI to run `git remote -v` before adding, changing, or pushing to remotes, and name whether you want `origin`, `upstream`, or another named remote updated.
