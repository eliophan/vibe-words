---
term: "git tag"
slug: git-tag
aliases: ["release tag"]
fields: [vibe-coding, deploy-ops]
topics: [version-control, git]
level: beginner
short_definition: "A named label pinned to a specific commit in Git, commonly used to mark a software release version."
example_prompt: "Create an annotated git tag v1.4.0 on the verified main commit after tests pass, and push only that tag to origin."
vague_phrases:
  - "mark this commit as release v1.0.0"
  - "put a version label on the current commit"
  - "pin a permanent name to this release snapshot"
ai_mistake: "An AI creates a branch instead of a tag, or forgets that git push does not upload tags unless pushed explicitly."
related: [commit-git, semantic-versioning, git-push, rollback-deploy]
sources:
  - title: "Git reference for git tag"
    url: "https://git-scm.com/docs/git-tag"
    supports: "Creates, lists, deletes, or verifies tag references under refs/tags/, supporting lightweight pointers as well as annotated (-a) and signed (-s) tag objects."
updated: 2026-12-16
---

## Explanation
A Git tag sticks a permanent human-readable name—such as `v1.2.0`—onto one specific commit so you can always find that exact release snapshot again. Unlike a branch, which moves forward with every new commit, a tag stays pinned to the commit it marks. It is like sticking an archive tab labeled "Edition 2" onto a specific dated snapshot in a filing cabinet.

## Why it exists
Commit hashes such as `9d139c3` are hard to remember and say nothing about which snapshot shipped to users or triggered a release pipeline. Tags give teams, CI release jobs, and package registries stable version landmarks to build from or roll back to.

## Where the name comes from
"Tag" comes from everyday English for attaching a short identifying label to an object.

## When prompting AI
Say whether you want an annotated tag (`git tag -a vX.Y.Z -m "..."`), name the target commit if not `HEAD`, and explicitly note whether the tag should be pushed (`git push origin vX.Y.Z`).
