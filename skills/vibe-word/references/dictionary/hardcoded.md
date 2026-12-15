---
term: "hardcoded"
slug: hardcoded
aliases: ["hard-coded"]
fields: ["vibe-coding", "backend-database"]
topics: ["code-quality", "configuration"]
level: beginner
short_definition: "Written directly into source code so changing the value requires a code edit."
example_prompt: "Replace the hardcoded API base URL in client.ts with the existing API_BASE_URL setting. Test both local development and staging values."
vague_phrases:
  - "move the value written in the file into settings"
  - "stop baking the URL into the app"
ai_mistake: "An AI may set a new fixed value that works locally but still breaks in staging."
related: ["environment-variable", "secrets-out-of-code"]
sources:
  - title: "The Twelve-Factor App, Config"
    url: "https://12factor.net/config"
    supports: "Explains that deployment-specific configuration should be kept separate from code."
  - title: "Wiktionary, Hard code"
    url: "https://en.wiktionary.org/wiki/hard_code"
    supports: "Defines the computing sense of hard code as putting fixed values in a program."
status: reviewed
updated: 2026-12-15
---

## Explanation
A hardcoded value is written into the program itself. It is like printing a daily price on a permanent shop sign. Changing the price then means replacing the sign instead of updating a label.

## Why it exists
Some values vary across machines, releases, or customers. If the source fixes such a value in place, every legitimate variation can require its own code change.

## Where the name comes from
Hardcoded combines hard, suggesting something fixed, with coded, meaning written in the program. Wiktionary records the computing sense. The cited sources do not document the word's history.

## When prompting AI
Name the value, where the new value should come from, and what should happen if it is missing. Identify which environments or callers need different values.
