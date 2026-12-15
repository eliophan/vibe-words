---
term: cohesion
slug: cohesion
aliases: []
fields: [vibe-coding, backend-database]
topics: [software-design, modularity]
level: intermediate
short_definition: How closely the things inside one module belong together and serve one clear purpose.
example_prompt: "utils.ts mixes date formatting, HTTP retries and string helpers. Raise cohesion: split it into dates.ts, http.ts and strings.ts, and move each function to the one it belongs to."
vague_phrases:
  - a utils file with everything in it
  - these functions have nothing to do with each other
  - the module has no clear purpose
ai_mistake: An AI tends to dump new helper functions into the nearest file, producing a low-cohesion "utils" or "helpers" module that grows without a theme.
related: [coupling, single-responsibility-principle, separation-of-concerns]
confused_with:
  - slug: coupling
    difference: Cohesion looks inside one module at how well its parts belong together; coupling looks between modules at how much they depend on each other.
english_example: "The class has low cohesion: half of its methods never touch its fields."
sources:
  - title: "Wikipedia: Cohesion (computer science)"
    url: "https://en.wikipedia.org/wiki/Cohesion_(computer_science)"
    supports: "definition: degree to which elements inside a module belong together; coupling and cohesion invented by Larry Constantine in the late 1960s"
status: reviewed
updated: 2026-12-15
---

## Explanation
A cohesive module is about one thing, and all its parts help with that thing.
A kitchen drawer for knives is cohesive. A drawer with knives, batteries, stamps and old keys is not: you never know where to look.

## Why it exists
Programs grow by adding code to wherever it is convenient. Over time a module collects unrelated parts.
The root problem is that nothing forces related things to stay together, so readers must search many places to understand one idea, and a change to one idea touches unrelated code.
High cohesion keeps one idea in one place, which is also why it pairs with low coupling.

## Where the name comes from
"Cohesion" is the everyday word for parts sticking together as one.
In software, Wikipedia says cohesion and coupling were invented by Larry Constantine in the late 1960s as part of structured design, published in 1974 and 1979.

## When prompting AI
Ask the AI to group code by the *reason it exists* and to avoid "utils" or "helpers" files.
Name the target modules yourself, so the AI moves code instead of inventing a new catch-all.
