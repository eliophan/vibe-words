---
term: "dead code"
slug: dead-code
aliases: []
fields: ["vibe-coding", "testing-debugging"]
topics: ["code-quality", "maintenance"]
level: beginner
short_definition: "Code that cannot run or no longer has a use in supported workflows."
example_prompt: "Find dead code in legacyExport.ts. Check direct callers and route registration before deleting anything, then run the export tests."
vague_phrases:
  - "remove the code nothing uses"
  - "find old branches that never run"
ai_mistake: "An AI may delete an export handler because it missed the route that loads the handler by name."
related: ["refactoring", "technical-debt"]
sources:
  - title: "Refactoring.Guru, Dead Code"
    url: "https://refactoring.guru/smells/dead-code"
    supports: "Defines dead code as unused or obsolete code and recommends deleting unused code and unneeded files."
status: reviewed
updated: 2026-12-15
---

## Explanation
Dead code is leftover code that serves no active purpose. It is like an old doorbell that is still mounted after its wires were removed. Some code is impossible to reach, while other code has lost all of its callers.

## Why it exists
Products change in small steps. A feature can lose its last use without anyone deleting its helper functions, and old code can still look like a maintained part of the system.

## Where the name comes from
Dead describes code that no longer takes part in the program's work. The cited source describes this usage and does not document its history.

## When prompting AI
Name the area to inspect and any dynamic callers, plugins, or compatibility promises. Ask the AI to show why a candidate is unused before removing it.
