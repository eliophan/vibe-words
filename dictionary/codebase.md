---
term: "codebase"
slug: codebase
aliases: ["code base", "source tree"]
fields: [vibe-coding, dev-slang]
topics: [coding-workflow, version-control]
level: beginner
short_definition: "The whole body of source code that makes up one software project or system, maintained together as a unit."
example_prompt: "Search the codebase for every place that calls getUser(). List file and line, but do not change anything."
vague_phrases:
  - "all my project's code"
  - "everything in the project"
ai_mistake: "An AI may answer about 'the codebase' after reading two files, and miss other places where the same code is used."
related: [repo, indexing, context-ai, at-mention]
confused_with:
  - slug: repo
    difference: "A codebase is the code itself, while a repo is the storage place that holds code, its history and other files."
sources:
  - title: "Wikipedia: Codebase"
    url: "https://en.wikipedia.org/wiki/Codebase"
    supports: "A codebase is a collection of source code maintained as a unit, often stored in a repository, and a repository may hold files that are not source code."
status: draft
updated: 2026-12-15
---

## Explanation
The codebase is all the source code of a project. It includes every file a developer writes to build the software, taken together as one thing.
Think of all the pages of a book, as opposed to one page.

## Why it exists
Software is made of many files that depend on each other. To make a safe change, you must think about the whole, not just the file in front of you. The word gives people one name for that whole.
For an AI, the codebase is usually far bigger than it can read at once, so it must find the right parts.

## Where the name comes from
The name is "code" plus "base": the base of code a project stands on. The Wikipedia page defines it but does not give a first use.

## When prompting AI
Say whether you mean the whole codebase or a folder. For a project-wide change, ask the AI to search first and list what it found before it edits.
