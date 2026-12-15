---
term: "npm"
slug: "npm"
aliases: ["npm CLI"]
fields: ["deploy-ops", "backend-database", "frontend-ui", "vibe-coding"]
topics: ["javascript", "dependencies", "package-management"]
level: "beginner"
short_definition: "The JavaScript package ecosystem and its command-line tool for installing dependencies, running scripts, and publishing packages."
example_prompt: "Use npm in this repo to install dependencies from package-lock.json with npm ci, then run the existing test script."
vague_phrases: ["install the packages listed by the project", "run the command from the package file"]
ai_mistake: "It runs npm install in CI and can update the lockfile when the job should use the checked-in dependency set."
related: ["environment-variable"]
sources:
  - title: "npm Docs, About npm"
    url: "https://docs.npmjs.com/about-npm/"
    supports: "The CLI, website, and registry and their roles in managing packages."
  - title: "npm CLI, project README"
    url: "https://github.com/npm/cli"
    supports: "The maintainers' explanation of the lowercase name and recursive abbreviation."
  - title: "npm Docs, npm ci"
    url: "https://docs.npmjs.com/cli/v11/commands/npm-ci"
    supports: "Clean installation using the lockfile and without updating it."
status: reviewed
updated: 2026-12-15
---

## Explanation
npm includes a registry of packages and a command-line tool for working with them. Think of a parts catalog and an ordering desk that can fetch the pieces a project lists. The CLI can also run scripts defined by the project.

## Why it exists
Projects depend on software that they did not write. Finding and copying each dependency by hand makes versions hard to track and builds hard to reproduce across machines. npm uses a package manifest and lockfile to record and install the dependency set.

## Where the name comes from
The npm CLI project describes `npm` as a recursive abbreviation for "npm is not an acronym." Its README documents the project's lowercase spelling and treats the phrase as wordplay about the name.

## When prompting AI
Name the working directory, the lockfile to honor, and the exact script or npm command to run.
