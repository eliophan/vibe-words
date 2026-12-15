---
term: works on my machine
slug: works-on-my-machine
aliases: [it works on my machine, WOMM]
fields: [dev-slang, deploy-ops, testing-debugging]
topics: [debugging, environments]
level: beginner
short_definition: Classic excuse when software runs on a developer's own laptop but fails for teammates, CI, or production users.
example_prompt: "This test passes locally but fails in CI—help me stop saying 'works on my machine'. Compare our Node version, timezone, and env vars in .github/workflows/ci.yml against package.json."
vague_phrases:
  - passes locally but fails in production
  - cannot reproduce the bug on my laptop
  - runs fine for me
ai_mistake: When debugging a bug that fails only in CI or production, an AI often focuses only on the code logic and ignores hidden environment differences like OS case sensitivity, timezones, or missing environment variables.
related: [flaky-test, happy-path, gotcha]
english_example: "We switched to Docker and pinned our lockfile to end the weekly 'works on my machine' surprises."
sources:
  - title: "Coding Horror: The 'Works on My Machine' Certification Program"
    url: "https://blog.codinghorror.com/the-works-on-my-machine-certification-program/"
    supports: "2007 satirical 'Works on My Machine' certification badge by Jeff Atwood, based on Joseph Cooney's idea"
status: reviewed
updated: 2026-12-15
---

## Explanation
"Works on my machine" is the classic, half-joking excuse a developer gives when a bug happens in production or on a teammate's computer, but not on their own laptop.
Think of a baker saying "the cake rose fine in my oven at home" while every bakery oven burns it because the recipe left out the temperature.
Usually it means the code secretly depends on something special installed or configured on that one computer.

## Why it exists
A developer's laptop accumulates global packages, cached files, local database rows, a specific OS, and a local timezone over months of work.
If the project does not lock down dependencies and configuration explicitly, code silently relies on that accidental setup and breaks everywhere else.
Mocking the excuse reminds teams to make builds reproducible with lockfiles, containers, and clean CI runs—not to close a bug just because it passes locally.

## Where the name comes from
The phrase is plain English turned into a long-running developer joke.
Its first use is not documented. On 15 March 2007, Jeff Atwood's Coding Horror blog published a joke 'Works on My Machine' certification badge, based on an idea by Joseph Cooney.

## Example
A route imports `./UserCard.tsx` as `./userCard.tsx`. It works on a macOS laptop (case-insensitive filesystem) and crashes in Linux production (case-sensitive filesystem).

## When prompting AI
When a bug only happens outside your machine, say "this is a 'works on my machine' failure" and paste both environments (OS, runtime version, CI config, lockfile).
Ask the AI to list hidden environment assumptions—such as filesystem case, locale, timezone, or missing env vars—rather than only reading the function body.
