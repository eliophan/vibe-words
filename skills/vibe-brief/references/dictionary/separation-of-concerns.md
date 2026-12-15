---
term: separation of concerns
slug: separation-of-concerns
aliases: [SoC]
fields: [vibe-coding, backend-database, frontend-ui]
topics: [software-design, modularity]
level: beginner
short_definition: Splitting a program into parts so that each part deals with one clear concern, such as data access, rules, or display.
example_prompt: "Apply separation of concerns to checkout.ts so that price calculation, database writes and the HTML response live in three separate modules, and calculation has no database imports."
vague_phrases:
  - everything is in one file
  - the function does too many things
  - keep the UI and the logic apart
ai_mistake: An AI puts the SQL query, pricing rule, and response formatting in one route handler, making the pricing rule harder to test and reuse.
related: [single-responsibility-principle, cohesion, coupling, encapsulation]
confused_with:
  - slug: single-responsibility-principle
    difference: Separation of concerns is a general idea about splitting any system by topic; the single responsibility principle is a narrower rule about one class or module having one reason to change.
english_example: "We moved validation out of the controller to keep a clean separation of concerns."
sources:
  - title: "Wikipedia: Separation of concerns"
    url: "https://en.wikipedia.org/wiki/Separation_of_concerns"
    supports: "definition; term probably coined by Dijkstra in 1974"
  - title: "E. W. Dijkstra, On the role of scientific thought (EWD447)"
    url: "https://www.cs.utexas.edu/~EWD/transcriptions/EWD04xx/EWD447.html"
    supports: "Dijkstra's use of the phrase and his explanation of examining one aspect at a time"
status: reviewed
updated: 2026-12-15
---

## Explanation
Give each part a clear concern. In a restaurant, the cook can change a recipe while the cashier keeps using the same payment process.

## Why it exists
A human can hold only a few things in mind at once.
When one piece of code mixes data access, rules and display, you must understand all three to change any one, and a change to one can break the others.
The root problem is limited attention. Separating concerns lets you think about one aspect at a time and change it without touching the rest.

## Where the name comes from
Edsger W. Dijkstra wrote the phrase "the separation of concerns" in his 1974 essay "On the role of scientific thought" (EWD447).
He used it for studying one aspect of a problem in depth while temporarily ignoring the others, and called it the only available technique he knew for effectively ordering one's thoughts.
Wikipedia says he probably coined the term there. A *concern* here means a topic you care about.

## When prompting AI
Say which concerns you want apart ("data access, business rules, presentation") and add a rule such as "the rules module must not import the database client".
Ask for a test that exercises the rules without starting the database.
