---
term: "ignore file"
slug: ignore-file
fields: [vibe-coding, security]
topics: [version-control, context-management]
level: beginner
short_definition: "A file listing patterns that tell a particular tool which files or folders to skip."
example_prompt: "Update the Git ignore file with /.env, node_modules/ and dist/. Check whether Git already tracks .env and report the result without opening it."
vague_phrases:
  - "hide these files from git"
  - "stop the AI from reading my secrets"
ai_mistake: "An AI may assume a file listed in .gitignore is hidden from it, but .gitignore only tells Git which untracked files to leave out."
related: [secrets-out-of-code, indexing, permissions, environment-variable, codebase]
sources:
  - title: "Git documentation: gitignore"
    url: "https://git-scm.com/docs/gitignore"
    supports: "A gitignore file specifies intentionally untracked files that Git should ignore."
status: reviewed
updated: 2026-12-16
---

## Explanation
An ignore file is a list of patterns for things a tool should skip. Git uses `.gitignore` for matching untracked files. Other tools, including AI coding tools, may have their own ignore files with their own rules.
It is like a "do not enter" list at the door.

## Why it exists
Not every file belongs in version control or in an AI's context. Generated folders are huge and noisy. Secret files such as `.env` must not be shared. A pattern list handles many files at once.
Each tool decides which ignore rules it follows. A pattern in `.gitignore` tells Git what to skip; it does not by itself stop another program from opening the file.

## Where the name comes from
The name is plain: the file lists what to ignore. The git documentation describes the file but not the history of the name.

## When prompting AI
Name the tool and the patterns. For Git, use `git check-ignore -v` to inspect which rule matches an untracked path and `git ls-files` to check if it is already tracked. Keep secrets outside the tool’s allowed paths.
