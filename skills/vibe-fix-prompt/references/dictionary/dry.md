---
term: DRY
slug: dry
aliases: [Don't Repeat Yourself]
fields: [vibe-coding, dev-slang]
topics: [simplicity, maintainability]
level: beginner
short_definition: A rule that each piece of knowledge in a system should have one clear, authoritative place, not be repeated.
example_prompt: "cart.ts, invoice.ts and email.ts each encode the same 20% sales tax rule. Apply DRY by defining the rate once in tax.ts and importing it in all three. Keep the existing totals."
vague_phrases:
  - I changed it in one place and forgot the others
  - there is copy-pasted code everywhere
  - the same logic is repeated
ai_mistake: An AI often copy-pastes a similar block for each new case, or, the opposite, merges two blocks that only look alike into one confusing function.
related: [single-source-of-truth, kiss, refactoring, abstraction]
confused_with:
  - slug: single-source-of-truth
    difference: DRY gives each piece of knowledge one authoritative representation. A single source of truth gives data one authority for updates.
english_example: "Those three validators are the same rule written three times, so let's DRY them up."
sources:
  - title: "Wikipedia: Don't repeat yourself"
    url: "https://en.wikipedia.org/wiki/Don%27t_repeat_yourself"
    supports: "statement 'Every piece of knowledge must have a single, unambiguous, authoritative representation within a system'; formulated by Andy Hunt and Dave Thomas in The Pragmatic Programmer (1999)"
status: reviewed
updated: 2026-12-15
---

## Explanation
If one rule or fact appears in many places, put it in one place and refer to it.
It is like a phone number in your contacts: you store it once, and every app reads it from there.

## Why it exists
When the same knowledge lives in several places, a change must be made in all of them.
People forget one, and the copies start to disagree. The bug then shows up far from the cause.
The root problem is that copies cannot update each other. One authoritative place means one edit.

## Where the name comes from
"DRY" is the acronym for "Don't Repeat Yourself".
Wikipedia says the principle was formulated by Andy Hunt and Dave Thomas in their book *The Pragmatic Programmer* (1999), and they apply it broadly: database schemas, test plans, the build system, even documentation.
Note that DRY is about repeated *knowledge*, not repeated lines that merely look alike.

## When prompting AI
Name the repeated thing and where it should live ("define the rate once in tax.ts").
Add "no behavior change" and ask for tests to still pass, so the AI does not merge code that only looks similar.
