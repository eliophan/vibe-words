---
term: "detached HEAD"
slug: detached-head
aliases: ["HEAD"]
fields: [vibe-coding, deploy-ops]
topics: [version-control, git]
level: intermediate
short_definition: "A Git state where the active pointer points directly to a commit instead of a named branch, leaving new commits unattached."
example_prompt: "Check if we are in a detached HEAD state; if so, create a new branch from here before making any commits so work is not lost."
vague_phrases:
  - "Git says I am not on any branch"
  - "I checked out an old commit and made edits without a branch"
  - "fix my repository when HEAD points to a commit hash instead of a branch"
ai_mistake: "An AI commits changes in detached HEAD state and then switches back to main, leaving the new commit orphaned with no branch pointing to it."
related: [branch-git, git-checkout, commit-git, git-tag]
sources:
  - title: "Git reference for git checkout"
    url: "https://git-scm.com/docs/git-checkout"
    supports: "Explains that HEAD normally refers to a named branch; checking out a specific commit or tag directly enters detached HEAD state where new commits are not referenced by any named branch."
updated: 2026-12-16
---

## Explanation
Normally, Git's `HEAD` points to a branch name such as `main`, and that branch moves forward whenever you commit. In a detached `HEAD` state, `HEAD` points straight at a raw commit hash or tag instead of a branch, so any commits you make do not belong to any branch. Think of reading a specific numbered snapshot without putting a moving bookmark on it—if you scribble new notes and walk away back to `main`, finding those unattached notes later is easy to forget.

## Why it exists
Checking out an exact commit hash, release tag, or `origin/main` directly is useful for inspecting old code or running `git bisect` without creating temporary branches. Naming the detached state warns you that you are off any branch before you commit work you want to keep.

## Where the name comes from
In Git, `HEAD` is the pointer to whatever you currently have checked out; when it points directly to a commit instead of a branch name, it is "detached" from all branches.

## When prompting AI
If you want to keep work started in detached `HEAD`, tell the AI to run `git switch -c <new-branch>` first so a named branch tracks your commits, or tell it to return cleanly to `main` if you were only reading an old commit.
