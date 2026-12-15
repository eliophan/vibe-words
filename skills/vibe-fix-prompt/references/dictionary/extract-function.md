---
term: "extract"
slug: extract-function
aliases: ["extract function", "extract method", "extract component"]
fields: ["vibe-coding", "frontend-ui"]
topics: ["refactoring", "code-structure"]
level: beginner
short_definition: "Moving a block of code into its own named function or component and replacing the block with a call to it."
example_prompt: "Extract the price formatting from lines 40 to 58 of Cart.tsx into a function formatPrice(cents: number, currency: string) in lib/money.ts, and call it from Cart.tsx. Do not change behavior. Run the existing tests after."
vague_phrases:
  - "split this big function up"
  - "pull this part out into its own thing"
ai_mistake: "An AI may extract the code and also change it, such as renaming variables or fixing a style issue, so the change is no longer a pure move."
related: ["refactoring", "single-responsibility-principle", "minimal-change", "spaghetti-code"]
sources:
  - title: "Refactoring Catalog: Extract Function"
    url: "https://refactoring.com/catalog/extractFunction.html"
    supports: "Shows the refactoring of turning a code fragment into a named function called from the original place; also known as Extract Method, and is the inverse of Inline Function."
status: reviewed
updated: 2026-12-15
---

## Explanation
Imagine cutting a long recipe into steps with a title each: "make the sauce", "cook the pasta". Extracting does that to code. You take a part of a big function, give it a name, and leave a short call in its place.

## Why it exists
Long blocks mix many ideas, and a reader must hold all of them to follow any one. A name tells what a part does without showing how. Small named pieces can be tested alone and reused. The same step applies to UI: a long component becomes smaller components.

## Where the name comes from
The refactoring catalog calls this refactoring "Extract Function", and lists "Extract Method" as an alias: you extract a fragment from its place. The page does not explain who coined the name.

## Example
Before: `console.log(name); console.log(amount);` inline. After: `printDetails(outstanding)`, with the two lines now inside `printDetails`.

## When prompting AI
Give the line range, the new name, the new file, the parameters and what must stay the same. Add "behavior must not change" and a test command to run afterward.
