---
term: "version control"
slug: version-control
aliases: []
fields: ["vibe-coding", "deploy-ops"]
topics: ["git", "coding-workflow"]
level: beginner
short_definition: "A system for recording changes to files so people can inspect, compare, and recover earlier versions."
example_prompt: "Put this project under version control with Git. Commit the source and lockfile, and leave .env and build output out of the commit."
vague_phrases:
  - "save a history of changes"
  - "set this up so I can recover old versions"
ai_mistake: "An AI may make a zip backup that offers no clear history of individual edits."
related: ["commit-git", "git-diff"]
sources:
  - title: "Pro Git, About Version Control"
    url: "https://git-scm.com/book/en/v2/Getting-Started-About-Version-Control"
    supports: "Defines version control as recording file changes so earlier versions can be recalled."
status: reviewed
updated: 2026-12-15
---

## Explanation
Version control records how files change over time. It is like saving dated drafts of a contract and keeping a clear record of which draft each person approved. Tools such as Git also help combine work from different people.

## Why it exists
Overwriting the same files erases the evidence needed to trace a regression or recover prior work. Copies scattered across machines can make it hard to tell which changes belong together.

## Where the name comes from
Version refers to a recorded state of the files. Control refers to managing those states and changes. The cited source describes the practice and does not document the phrase's history.

## When prompting AI
Name the tool and which files the history should include. Specify the checkpoint you want and whether the AI should commit any changes it finds.
