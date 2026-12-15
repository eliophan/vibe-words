---
term: spaghetti code
slug: spaghetti-code
aliases: [spaghetti]
fields: [dev-slang, vibe-coding, backend-database, frontend-ui]
topics: [code-quality, maintainability]
level: beginner
short_definition: Tangled, unstructured code whose control flow jumps around so much that it is hard to follow or change.
example_prompt: "Untangle the spaghetti code in src/orderFlow.ts: split the 300-line nested callback chain into 3 named async functions and keep all existing tests passing."
vague_phrases:
  - messy tangled code
  - code that jumps everywhere
  - impossible to follow the logic
ai_mistake: When asked to patch a feature quickly, an AI often adds more nested `if` branches and shared flags on top of existing logic, turning a simple file into spaghetti code.
related: [code-smell, boilerplate, brownfield]
english_example: "Touching the billing module feels risky because years of quick patches turned it into spaghetti code."
sources:
  - title: "Wikipedia: Spaghetti code"
    url: "https://en.wikipedia.org/wiki/Spaghetti_code"
    supports: "definition; early references by Martin Hopkins (1972) and Richard Conway (1978); uncertain exact coiner; association with unstructured control flow and goto"
status: reviewed
updated: 2026-12-15
---

## Explanation
Spaghetti code is source code with twisted, tangled control flow where functions, flags, and jumps weave through each other with no clear structure.
Think of pulling one strand out of a bowl of cooked spaghetti: ten other strands move with it, and you cannot tell where any strand starts or ends.
It may still run, but fixing one bug often breaks something far away.

## Why it exists
Code rarely starts as spaghetti; it becomes tangled when urgent fixes are piled onto a module without redesigning its boundaries.
When one function handles five different jobs and mutates shared state, every new condition adds another hidden interaction.
Naming spaghetti code signals that patching on top will only make things worse and that the structure needs to be untangled first.

## Where the name comes from
The metaphor compares tangled execution paths to a plate of cooked spaghetti.
According to Wikipedia, it is unclear who first coined the exact phrase "spaghetti code." Early published uses of the spaghetti image include Martin Hopkins in 1972—writing about eliminating `goto` so programs would not look like "a bowl of spaghetti"—and Richard Conway in his 1978 book describing programs with "the same clean logical structure as a plate of spaghetti."

## When prompting AI
Say "do not turn this into spaghetti code; extract small, single-purpose functions" when adding new cases to an existing file.
When cleaning up messy code, give a concrete target, such as "flatten nested conditionals with early returns and separate validation from database writes in src/orders.ts."
