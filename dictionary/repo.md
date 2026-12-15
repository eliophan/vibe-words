---
term: "repo"
slug: repo
sense: version control
aliases: ["git repo"]
fields: [vibe-coding, dev-slang]
topics: [version-control, coding-workflow]
level: beginner
short_definition: "A place to store a project's files and their recorded revision history."
example_prompt: "In this repo, find where the version number is set, change it to 2.4.0, and commit on a new branch named release-2-4-0. Do not push."
vague_phrases:
  - "the project folder with history"
  - "where my code is saved on GitHub"
ai_mistake: "An AI may treat the repo as only the current files and ignore its history, branches or what is not committed."
related: [codebase, commit-git, branch-git, pull-request]
confused_with:
  - slug: codebase
    difference: "A repo is the store that holds code and its change history, while the codebase is the source code itself."
sources:
  - title: "GitHub Docs: About repositories"
    url: "https://docs.github.com/en/repositories/creating-and-managing-repositories/about-repositories"
    supports: "A repository contains all of your code, your files, and each file's revision history."
status: reviewed
updated: 2026-12-15
---

## Explanation
A repo, short for repository, holds project files and records changes that were saved as revisions. You can go back to an earlier version, compare versions, and work on separate lines of changes.
Think of a filing cabinet that keeps the versions you chose to file.

## Why it exists
Files change over time and many people edit them. Without saved revisions, it is harder to recover an earlier version or see who changed what. A repository keeps that history in one place and lets people share it.

## Where the name comes from
"Repository" means a place where things are stored. "Repo" is the short form. The GitHub page uses the long word and does not give the history of the short one.

## When prompting AI
Say what is in scope: this repo only, which branch, whether to commit, and whether to push. Ask the AI to report which files it changed so you can check the diff.
