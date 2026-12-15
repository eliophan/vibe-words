---
term: "git clone"
slug: git-clone
aliases: ["clone", "clone repo"]
fields: [vibe-coding, deploy-ops]
topics: [version-control, git]
level: beginner
short_definition: "A command that copies a remote repository and its history into a new directory on your machine."
example_prompt: "Run git clone on the repository URL into ./tmp-check and verify the test suite passes from a clean checkout."
vague_phrases:
  - "download the whole repo onto my computer"
  - "make a fresh local copy of the project"
  - "copy a GitHub project to my machine"
ai_mistake: "An AI downloads a ZIP archive or copies files manually, missing the Git history and remote tracking needed to pull and push later."
related: [repo, git-remote, git-pull, git-fetch]
confused_with:
  - slug: git-fork
    difference: "Cloning copies a repository onto your local machine; forking creates a separate hosted copy under your account on a platform such as GitHub."
sources:
  - title: "Git reference for git clone"
    url: "https://git-scm.com/docs/git-clone"
    supports: "Clones a repository into a new directory, creates remote-tracking branches under refs/remotes/origin, and checks out an initial branch."
updated: 2026-12-16
---

## Explanation
Running `git clone` copies an existing repository into a new folder on your computer, sets up `origin` to point back to where it came from, and checks out the default branch so you can start working. It is like making a full working copy of a project binder, complete with its revision log and return address. Once cloned, normal commands like `git pull`, `git commit`, and `git push` work immediately.

## Why it exists
Downloading raw files without Git history cuts your copy off from future updates and makes it impossible to push changes back or view past commits. Cloning creates a full local repository linked to its remote in one step.

## Where the name comes from
"Clone" comes from biology and everyday English for making an identical copy—here creating a complete local duplicate of a repository.

## When prompting AI
Give the repository URL and target directory if you do not want the default folder name. For huge histories in CI or temporary checks, mention `--depth 1` (shallow clone) when full history is unnecessary.
